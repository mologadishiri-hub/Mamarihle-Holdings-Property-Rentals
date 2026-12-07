import type { LocationSlug } from "@/data/properties";

export const VALID_LOCATION_SLUGS: readonly LocationSlug[] = [
  "white-city",
  "vusimuzi",
  "mhluzi",
];

export const VALID_OCCUPANCIES = ["Single individual", "Couple"] as const;
export type OccupancyOption = (typeof VALID_OCCUPANCIES)[number];

export const PREFERRED_CONTACT_METHODS = ["WhatsApp", "Phone call", "Email"] as const;
export type PreferredContactMethod = (typeof PREFERRED_CONTACT_METHODS)[number];

export const VIEWING_TIME_SLOTS = [
  "Morning (08:00 – 12:00)",
  "Afternoon (12:00 – 16:00)",
  "Late Afternoon (16:00 – 18:00)",
  "Flexible",
] as const;
export type ViewingTimeSlot = (typeof VIEWING_TIME_SLOTS)[number];

export interface ViewingAppointmentInput {
  fullName: string;
  phone: string;
  email: string;
  preferredContactMethod: string;
  locationSlug: string;
  occupancy: string;
  roomInterest: string;
  expectedMoveInDate?: string;
  preferredDate: string;
  preferredTime: string;
  notes?: string;
  privacyAcknowledged: boolean;
}

export interface ValidatedViewingAppointment {
  fullName: string;
  phone: string;
  email: string;
  preferredContactMethod: PreferredContactMethod;
  locationSlug: LocationSlug;
  occupancy: OccupancyOption;
  roomInterest: string;
  expectedMoveInDate: string | null;
  preferredDate: string;
  preferredTime: ViewingTimeSlot;
  notes: string | null;
  privacyAcknowledged: true;
}

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export function getTodayIsoDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function validateViewingAppointment(
  input: ViewingAppointmentInput,
  todayIso: string = getTodayIsoDate(),
): { ok: true; data: ValidatedViewingAppointment } | { ok: false; error: string } {
  const fullName = input.fullName.trim();
  if (fullName.length < 2 || fullName.length > 120) {
    return { ok: false, error: "Please enter your full name and surname." };
  }

  const phone = input.phone.trim();
  if (phone.replace(/\D/g, "").length < 7 || phone.length > 30) {
    return { ok: false, error: "Please enter a valid phone or WhatsApp number." };
  }

  const email = input.email.trim();
  if (email.length === 0 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  if (
    !PREFERRED_CONTACT_METHODS.includes(input.preferredContactMethod as PreferredContactMethod)
  ) {
    return { ok: false, error: "Please choose your preferred contact method." };
  }

  if (!VALID_LOCATION_SLUGS.includes(input.locationSlug as LocationSlug)) {
    return { ok: false, error: "Please choose White City, Vusimuzi, or Mhluzi." };
  }

  const roomInterest = input.roomInterest.trim().slice(0, 160);
  if (roomInterest.length < 2) {
    return { ok: false, error: "Please select or enter your preferred room type." };
  }

  if (!VALID_OCCUPANCIES.includes(input.occupancy as OccupancyOption)) {
    return { ok: false, error: "Please choose a valid occupancy type." };
  }

  const expectedMoveInDate = input.expectedMoveInDate?.trim() ?? "";
  if (expectedMoveInDate.length > 0) {
    if (!DATE_PATTERN.test(expectedMoveInDate)) {
      return { ok: false, error: "Please enter a valid expected move-in date or leave it blank." };
    }
    if (expectedMoveInDate < todayIso) {
      return {
        ok: false,
        error: "Expected move-in date cannot be in the past. Please choose today or a future date.",
      };
    }
  }

  const preferredDate = input.preferredDate.trim();
  if (!DATE_PATTERN.test(preferredDate)) {
    return { ok: false, error: "Please choose your preferred viewing date." };
  }
  if (preferredDate < todayIso) {
    return { ok: false, error: "Please select today or an upcoming date for your viewing." };
  }

  if (!VIEWING_TIME_SLOTS.includes(input.preferredTime as ViewingTimeSlot)) {
    return { ok: false, error: "Please choose a preferred time slot." };
  }

  if (!input.privacyAcknowledged) {
    return {
      ok: false,
      error: "Please acknowledge the Privacy Notice before submitting your viewing enquiry.",
    };
  }

  const notes = input.notes?.trim().slice(0, 1000) ?? "";

  return {
    ok: true,
    data: {
      fullName,
      phone,
      email,
      preferredContactMethod: input.preferredContactMethod as PreferredContactMethod,
      locationSlug: input.locationSlug as LocationSlug,
      occupancy: input.occupancy as OccupancyOption,
      roomInterest,
      expectedMoveInDate: expectedMoveInDate || null,
      preferredDate,
      preferredTime: input.preferredTime as ViewingTimeSlot,
      notes: notes || null,
      privacyAcknowledged: true,
    },
  };
}