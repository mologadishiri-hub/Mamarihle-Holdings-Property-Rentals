import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import {
  BUSINESS_CONTACT,
  PROPERTY_LOCATIONS,
  RENTAL_PROCESS_STEPS,
  ROOM_LISTINGS,
  buildWhatsAppUrl,
  getRoomsByLocation,
} from "@/data/properties";
import { POLICY_SECTIONS } from "@/data/policies";
import { validateViewingAppointment } from "@/lib/viewings.validation";
import { routeTree } from "@/routeTree.gen";

describe("Mamarihle Holdings catalogue and routing rules", () => {
  it("includes White City, Vusimuzi, and Mhluzi as separate locations", () => {
    expect(PROPERTY_LOCATIONS.map((l) => l.name)).toEqual([
      "White City",
      "Vusimuzi",
      "Mhluzi",
    ]);
    for (const loc of PROPERTY_LOCATIONS) {
      expect(getRoomsByLocation(loc.slug).length).toBeGreaterThan(0);
    }
  });

  it("publishes the confirmed monthly rental band for each location", () => {
    const bands: Record<string, number[]> = {};
    for (const loc of PROPERTY_LOCATIONS) {
      bands[loc.slug] = [loc.priceBand.minZar, loc.priceBand.maxZar];
    }

    expect(bands).toEqual({
      "white-city": [1600, 2400],
      vusimuzi: [1200, 1400],
      mhluzi: [2400, 2500],
    });
  });

  it("keeps every room's monthly rent inside its location's confirmed band", () => {
    for (const room of ROOM_LISTINGS) {
      const location = PROPERTY_LOCATIONS.find(
        (loc) => loc.slug === room.locationSlug,
      );
      if (!location) throw new Error(`No location for room ${room.id}`);

      expect(room.monthlyRentZar).toBeGreaterThanOrEqual(
        location.priceBand.minZar,
      );
      expect(room.monthlyRentZar).toBeLessThanOrEqual(location.priceBand.maxZar);
    }
  });

  it("gives every Mhluzi room a shower, toilet, wardrobe, and kitchenette", () => {
    const mhluziRooms = getRoomsByLocation("mhluzi");
    expect(mhluziRooms.length).toBeGreaterThan(0);

    for (const room of mhluziRooms) {
      const facilities = room.facilities.join(" ").toLowerCase();
      expect(facilities).toContain("shower");
      expect(facilities).toContain("toilet");
      expect(facilities).toContain("wardrobe");
      expect(facilities).toContain("kitchenette");
      expect(room.facilitiesConfirmed).toBe(true);
    }
  });

  it("keeps all rentals within the R1,200 to R2,500 overall range", () => {
    const rents = ROOM_LISTINGS.map((r) => r.monthlyRentZar).sort((a, b) => a - b);
    expect(rents).toEqual([1200, 1400, 1600, 2400, 2400, 2500]);
    for (const room of ROOM_LISTINGS) {
      expect(room.monthlyRentZar).toBeGreaterThanOrEqual(1200);
      expect(room.monthlyRentZar).toBeLessThanOrEqual(2500);
      expect(room.title.toLowerCase()).not.toContain("sample");
      expect(room.description.toLowerCase()).not.toContain("sample");
    }
  });

  it("matches all seven website pages including policies", () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
    });

    for (const path of [
      "/",
      "/about",
      "/properties",
      "/rooms",
      "/book-a-viewing",
      "/contact",
      "/policies",
    ]) {
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    }
  });

  it("publishes all eight draft policy sections", () => {
    expect(POLICY_SECTIONS).toHaveLength(8);
    expect(POLICY_SECTIONS.map((p) => p.id)).toEqual([
      "privacy-policy",
      "website-terms",
      "viewing-booking-policy",
      "rental-application-policy",
      "payments-deposit-policy",
      "maintenance-repairs-policy",
      "house-rules",
      "complaints-disputes",
    ]);
  });

  it("builds a standard encoded WhatsApp click-to-chat URL", () => {
    expect(BUSINESS_CONTACT.whatsappNumber).toBe("27834418192");
    const url = buildWhatsAppUrl("Hello Mamarihle Holdings");
    expect(url).toBe("https://wa.me/27834418192?text=Hello%20Mamarihle%20Holdings");
  });

  it("defines the 5-step viewing-to-keys rental process in order", () => {
    expect(RENTAL_PROCESS_STEPS).toHaveLength(5);
    expect(RENTAL_PROCESS_STEPS.map((s) => s.step)).toEqual([1, 2, 3, 4, 5]);
    expect(RENTAL_PROCESS_STEPS[0]?.title.toLowerCase()).toContain("viewing");
    expect(RENTAL_PROCESS_STEPS[1]?.title.toLowerCase()).toContain("id");
    expect(RENTAL_PROCESS_STEPS[2]?.title.toLowerCase()).toContain("lease");
    expect(RENTAL_PROCESS_STEPS[3]?.title.toLowerCase()).toContain("bank");
    expect(RENTAL_PROCESS_STEPS[4]?.title.toLowerCase()).toContain("keys");
  });

  it("validates viewing appointment bookings and rejects past dates or invalid fields", () => {
    const valid = validateViewingAppointment(
      {
        fullName: "Thabo Mokoena",
        phone: "083 441 8192",
        email: "thabo@example.com",
        preferredContactMethod: "WhatsApp",
        locationSlug: "mhluzi",
        occupancy: "Single individual",
        roomInterest: "Comfortable Single Room (R2,400/month)",
        expectedMoveInDate: "2027-01-01",
        preferredDate: "2026-12-10",
        preferredTime: "Morning (08:00 – 12:00)",
        privacyAcknowledged: true,
      },
      "2026-12-05",
    );
    expect(valid.ok).toBe(true);

    const missingPrivacy = validateViewingAppointment(
      {
        fullName: "Thabo Mokoena",
        phone: "083 441 8192",
        email: "thabo@example.com",
        preferredContactMethod: "WhatsApp",
        locationSlug: "mhluzi",
        occupancy: "Single individual",
        roomInterest: "Any suitable room",
        preferredDate: "2026-12-10",
        preferredTime: "Morning (08:00 – 12:00)",
        privacyAcknowledged: false,
      },
      "2026-12-05",
    );
    expect(missingPrivacy.ok).toBe(false);

    const missingEmail = validateViewingAppointment(
      {
        fullName: "Thabo Mokoena",
        phone: "083 441 8192",
        email: "",
        preferredContactMethod: "Phone call",
        locationSlug: "white-city",
        occupancy: "Couple",
        roomInterest: "Any suitable room",
        preferredDate: "2026-12-10",
        preferredTime: "Afternoon (12:00 – 16:00)",
        privacyAcknowledged: true,
      },
      "2026-12-05",
    );
    expect(missingEmail.ok).toBe(false);

    const pastDate = validateViewingAppointment(
      {
        fullName: "Thabo Mokoena",
        phone: "083 441 8192",
        email: "thabo@example.com",
        preferredContactMethod: "Phone call",
        locationSlug: "white-city",
        occupancy: "Couple",
        roomInterest: "Any suitable room",
        preferredDate: "2026-12-01",
        preferredTime: "Afternoon (12:00 – 16:00)",
        privacyAcknowledged: true,
      },
      "2026-12-05",
    );
    expect(pastDate.ok).toBe(false);

    const badLocation = validateViewingAppointment(
      {
        fullName: "Thabo Mokoena",
        phone: "083 441 8192",
        email: "thabo@example.com",
        preferredContactMethod: "Email",
        locationSlug: "unknown-area",
        occupancy: "Single individual",
        roomInterest: "Any suitable room",
        preferredDate: "2026-12-10",
        preferredTime: "Flexible",
        privacyAcknowledged: true,
      },
      "2026-12-05",
    );
    expect(badLocation.ok).toBe(false);
  });
});
