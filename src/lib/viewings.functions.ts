import { createServerFn } from "@tanstack/react-start";
import {
  validateViewingAppointment,
  type ViewingAppointmentInput,
} from "@/lib/viewings.validation";

export type SubmitViewingResult =
  | { ok: true; id: string; createdAt: string }
  | { ok: false; error: string };

export const submitViewingAppointment = createServerFn({ method: "POST" })
  .inputValidator((input: ViewingAppointmentInput) => input)
  .handler(async ({ data }): Promise<SubmitViewingResult> => {
    const validated = validateViewingAppointment(data);
    if (!validated.ok) {
      return { ok: false, error: validated.error };
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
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
      })
      .select("id, created_at")
      .single();

    if (error || !row) {
      console.error("Failed to save viewing appointment:", error?.message);
      return {
        ok: false,
        error: "Could not save your viewing request right now. Please try again or reach us on WhatsApp.",
      };
    }

    return { ok: true, id: row.id, createdAt: row.created_at };
  });