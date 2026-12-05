import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import {
  PROPERTY_LOCATIONS,
  ROOM_LISTINGS,
  getRoomsByLocation,
} from "@/data/properties";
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
});
