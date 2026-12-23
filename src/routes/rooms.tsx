import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Info } from "lucide-react";
import { GoldParticles } from "@/components/GoldParticles";
import { RevealSection } from "@/components/RevealSection";
import { RoomCard } from "@/components/RoomCard";
import {
  PROPERTY_LOCATIONS,
  ROOM_LISTINGS,
  type LocationSlug,
} from "@/data/properties";
import { cn } from "@/lib/utils";

const VALID_LOCATIONS: LocationSlug[] = ["white-city", "vusimuzi", "mhluzi"];

function isLocationSlug(value: unknown): value is LocationSlug {
  return typeof value === "string" && VALID_LOCATIONS.includes(value as LocationSlug);
}

export const Route = createFileRoute("/rooms")({
  validateSearch: (search: Record<string, unknown>): { location?: LocationSlug } => {
    if (isLocationSlug(search["location"])) {
      return { location: search["location"] };
    }
    return {};
  },
  head: () => ({
    meta: [
      { title: "Available Rooms | Mamarihle Holdings – Property Rentals" },
      {
        name: "description",
        content:
          "Browse residential rental rooms in White City, Vusimuzi, and Mhluzi with clear monthly Rand pricing, facilities, and occupancy details.",
      },
      { property: "og:title", content: "Available Rooms | Mamarihle Holdings" },
      {
        property: "og:description",
        content:
          "View rental rooms by location, monthly Rand pricing, room facilities, and availability.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RoomsPage,
});

function RoomsPage() {
  const { location: initialLocation } = Route.useSearch();
  const [selectedLocation, setSelectedLocation] = useState<LocationSlug | "all">(
    initialLocation ?? "all",
  );
  const [availableOnly, setAvailableOnly] = useState(false);
  const hasConfirmedStatuses = ROOM_LISTINGS.some((room) => room.availability !== "unconfirmed");

  const filteredRooms = ROOM_LISTINGS.filter((room) => {
    if (selectedLocation !== "all" && room.locationSlug !== selectedLocation) return false;
    if (hasConfirmedStatuses && availableOnly && room.availability !== "available") return false;
    return true;
  });

  const selectedLocationName =
    selectedLocation === "all"
      ? null
      : PROPERTY_LOCATIONS.find((l) => l.slug === selectedLocation)?.name ?? null;

  return (
    <>
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <GoldParticles density={22} />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
            Available Rooms
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-ivory sm:text-5xl">
            Residential Accommodation Listings
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/80">
            Three locations — White City, Vusimuzi, and Mhluzi — with different rooms to
            accommodate everyone's affordability (R1,200 – R2,500 / month).
          </p>
        </div>
      </section>

      <RevealSection className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex items-start gap-3 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3.5 text-xs leading-relaxed text-charcoal sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
          <p>
            <strong>Pricing &amp; Facilities Notice:</strong> Monthly rentals follow the confirmed
            bands for each area — White City R1,600–R2,400, Vusimuzi R1,200–R1,400, and Mhluzi
            R2,400–R2,500. Every Mhluzi room includes a private shower, toilet, built-in wardrobe,
            and kitchenette. Facilities at White City and Vusimuzi are indicative and confirmed
            during viewing. Please contact us to confirm current room availability.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-center">
          <div role="group" aria-label="Filter by location" className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedLocation("all")}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200",
                selectedLocation === "all"
                  ? "bg-charcoal text-ivory shadow-sm"
                  : "border border-border bg-card text-charcoal hover:border-gold",
              )}
            >
              All {PROPERTY_LOCATIONS.length} Locations
            </button>
            {PROPERTY_LOCATIONS.map((loc) => {
              const active = selectedLocation === loc.slug;
              return (
                <button
                  key={loc.slug}
                  type="button"
                  onClick={() => setSelectedLocation(loc.slug)}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200",
                    active
                      ? "bg-charcoal text-ivory shadow-sm"
                      : "border border-border bg-card text-charcoal hover:border-gold",
                  )}
                >
                  {loc.name}
                </button>
              );
            })}
          </div>

          {hasConfirmedStatuses && (
            <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs font-medium text-charcoal">
              <input
                type="checkbox"
                checked={availableOnly}
                onChange={(e) => setAvailableOnly(e.target.checked)}
                className="h-4 w-4 rounded border-border accent-gold"
              />
              Show available only
            </label>
          )}
        </div>

        <p className="mt-5 text-xs font-medium text-muted-foreground">
          Showing {filteredRooms.length} room {filteredRooms.length === 1 ? "option" : "options"}{" "}
          {selectedLocationName
            ? `in ${selectedLocationName}`
            : `across our ${PROPERTY_LOCATIONS.length} locations (White City, Vusimuzi, and Mhluzi)`}
          .
        </p>

        {/* Room Grid */}
        {filteredRooms.length > 0 ? (
          <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-xl border border-border bg-card p-10 text-center">
            <p className="font-serif text-xl font-semibold text-charcoal">
              No rooms match your current filter
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Try viewing all locations or turning off the availability filter.
            </p>
          </div>
        )}
      </RevealSection>
    </>
  );
}