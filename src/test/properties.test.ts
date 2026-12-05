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
  it("includes White City, Vusmuz, and Mhluzi as separate locations", () => {
    expect(PROPERTY_LOCATIONS.map((l) => l.name)).toEqual([
      "White City",
      "Vusmuz",
      "Mhluzi",
    ]);
    for (const loc of PROPERTY_LOCATIONS) {
      expect(getRoomsByLocation(loc.slug).length).toBeGreaterThan(0);
    }
  });

  it("keeps sample monthly rentals within the R700 to R2,500 indicative range", () => {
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