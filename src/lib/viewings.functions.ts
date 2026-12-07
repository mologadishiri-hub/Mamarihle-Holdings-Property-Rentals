import { createServerFn } from "@tanstack/react-start";
import {
  validateViewingAppointment,
  type ViewingAppointmentInput,
} from "@/lib/viewings.validation";
import {
  BOT_MESSAGE,
  DUPLICATE_WINDOW_MS,
  RATE_LIMIT_MESSAGE,
  RATE_LIMITS,
  isRateLimited,
  isValidToken,
  looksLikeBot,
} from "@/lib/viewings.guard";

export type SubmitViewingResult =
  | { ok: true }
  | { ok: false; error: string };

type SubmitInput = ViewingAppointmentInput & {
  submissionToken: string;
  website: string;
  formStartedAt: number;
};

// Every successful or duplicate submission gets this same reply, so a visitor can never
// learn whether someone else's enquiry exists.
const ACCEPTED = { ok: true } as const;
const UNAVAILABLE_MESSAGE =
  "We couldn't submit your request right now. Please try again later or message us on WhatsApp.";

async function sha256Hex(value: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}

export const submitViewingAppointment = createServerFn({ method: "POST" })
  .inputValidator((input: unknown): SubmitInput => {
    const o = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
    const str = (v: unknown, max = 2000) =>
      typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").slice(0, max) : "";
    return {
      fullName: str(o["fullName"]), phone: str(o["phone"]), email: str(o["email"]),
      preferredContactMethod: str(o["preferredContactMethod"]), locationSlug: str(o["locationSlug"]),
      occupancy: str(o["occupancy"]), roomInterest: str(o["roomInterest"]),
      expectedMoveInDate: str(o["expectedMoveInDate"]), preferredDate: str(o["preferredDate"]),
      preferredTime: str(o["preferredTime"]), notes: str(o["notes"]),
      privacyAcknowledged: o["privacyAcknowledged"] === true,
      submissionToken: str(o["submissionToken"], 64),
      website: str(o["website"], 200),
      formStartedAt: typeof o["formStartedAt"] === "number" ? o["formStartedAt"] : 0,
    };
  })
  .handler(async ({ data }): Promise<SubmitViewingResult> => {
    const now = Date.now();
    if (looksLikeBot(data.website, data.formStartedAt, now) || !isValidToken(data.submissionToken)) {
      return { ok: false, error: BOT_MESSAGE };
    }

    const validated = validateViewingAppointment(data);
    if (!validated.ok) return { ok: false, error: validated.error };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { getRequestIP } = await import("@tanstack/react-start/server");

    // Same one-time form code already saved → treat as success (double click / retry).
    const { data: existing, error: existingError } = await supabaseAdmin
      .from("viewing_appointments")
      .select("id")
      .eq("submission_token", data.submissionToken)
      .maybeSingle();
    if (existingError) {
      console.error("Enquiry check failed:", existingError.message);
      return { ok: false, error: UNAVAILABLE_MESSAGE };
    }
    if (existing) return ACCEPTED;

    // Rate limit by a hashed (never stored raw) client address. Caller-controlled
    // forwarded headers are never trusted; without a runtime-provided address we refuse.
    const ip = getRequestIP()?.trim();
    if (!ip) return { ok: false, error: UNAVAILABLE_MESSAGE };
    const ipHash = await sha256Hex(`mamarihle-viewings:${ip}`);
    const longest = Math.max(...RATE_LIMITS.map((l) => l.windowMs));
    const since = new Date(now - longest).toISOString();
    const { data: attempts, error: attemptsError } = await supabaseAdmin
      .from("viewing_submission_attempts")
      .select("created_at")
      .eq("ip_hash", ipHash)
      .gte("created_at", since);
    if (attemptsError || !attempts) {
      console.error("Rate-limit lookup failed:", attemptsError?.message);
      return { ok: false, error: UNAVAILABLE_MESSAGE };
    }
    if (isRateLimited(attempts.map((x) => Date.parse(x.created_at)), now)) {
      return { ok: false, error: RATE_LIMIT_MESSAGE };
    }
    const { error: recordError } = await supabaseAdmin
      .from("viewing_submission_attempts")
      .insert({ ip_hash: ipHash });
    if (recordError) {
      console.error("Rate-limit record failed:", recordError.message);
      return { ok: false, error: UNAVAILABLE_MESSAGE };
    }

    // Identical enquiry recently → do not save twice.
    const { data: dup, error: dupError } = await supabaseAdmin
      .from("viewing_appointments")
      .select("id")
      .eq("phone", validated.data.phone)
      .eq("location_slug", validated.data.locationSlug)
      .eq("preferred_date", validated.data.preferredDate)
      .gte("created_at", new Date(now - DUPLICATE_WINDOW_MS).toISOString())
      .limit(1)
      .maybeSingle();
    if (dupError) {
      console.error("Enquiry check failed:", dupError.message);
      return { ok: false, error: UNAVAILABLE_MESSAGE };
    }
    if (dup) return ACCEPTED;

    const { data: row, error } = await supabaseAdmin
      .from("viewing_appointments")
      .insert({
        full_name: validated.data.fullName,
        phone: validated.data.phone,
        email: validated.data.email,
        preferred_contact_method: validated.data.preferredContactMethod,
        location_slug: validated.data.locationSlug,
        occupancy: validated.data.occupancy,
        room_interest: validated.data.roomInterest,
        expected_move_in_date: validated.data.expectedMoveInDate,
        preferred_date: validated.data.preferredDate,
        preferred_time: validated.data.preferredTime,
        notes: validated.data.notes,
        privacy_acknowledged: validated.data.privacyAcknowledged,
        submission_token: data.submissionToken,
      })
      .select("id")
      .single();

    if (error || !row) {
      if (error?.code === "23505") {
        const { data: again } = await supabaseAdmin
          .from("viewing_appointments").select("id")
          .eq("submission_token", data.submissionToken).maybeSingle();
        if (again) return ACCEPTED;
      }
      console.error("Failed to save viewing appointment:", error?.message);
      return {
        ok: false,
        error: "Could not save your viewing request right now. Please try again or reach us on WhatsApp.",
      };
    }
    return ACCEPTED;
  });
