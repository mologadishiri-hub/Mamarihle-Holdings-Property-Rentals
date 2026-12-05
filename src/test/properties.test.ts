import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import {
  PROPERTY_LOCATIONS,
  RENTAL_PROCESS_STEPS,
  ROOM_LISTINGS,
  getRoomsByLocation,
} from "@/data/properties";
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
      vusimuzi: [700, 1400],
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

  it("keeps all rentals within the R700 to R2,500 overall range", () => {
    for (const room of ROOM_LISTINGS) {
      expect(room.monthlyRentZar).toBeGreaterThanOrEqual(700);
      expect(room.monthlyRentZar).toBeLessThanOrEqual(2500);
      expect(room.isSample).toBe(true);
    }
  });

  it("matches all five requested website pages", () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
    });

    for (const path of ["/", "/about", "/properties", "/rooms", "/contact"]) {
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    }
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
        locationSlug: "mhluzi",
        occupancy: "Single individual",
        preferredDate: "2026-12-10",
        preferredTime: "Morning (08:00 – 12:00)",
      },
      "2026-12-05",
    );
    expect(valid.ok).toBe(true);

    const pastDate = validateViewingAppointment(
      {
        fullName: "Thabo Mokoena",
        phone: "083 441 8192",
        locationSlug: "white-city",
        occupancy: "Couple",
        preferredDate: "2026-12-01",
        preferredTime: "Afternoon (12:00 – 16:00)",
      },
      "2026-12-05",
    );
    expect(pastDate.ok).toBe(false);

    const badLocation = validateViewingAppointment(
      {
        fullName: "Thabo Mokoena",
        phone: "083 441 8192",
        locationSlug: "unknown-area",
        occupancy: "Single individual",
        preferredDate: "2026-12-10",
        preferredTime: "Flexible",
      },
      "2026-12-05",
    );
    expect(badLocation.ok).toBe(false);
  });
});
