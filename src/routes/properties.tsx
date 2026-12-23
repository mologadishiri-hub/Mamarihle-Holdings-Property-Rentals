import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GoldParticles } from "@/components/GoldParticles";
import { RevealSection } from "@/components/RevealSection";
import { RoomCard } from "@/components/RoomCard";
import { getRoomsByLocation, PROPERTY_LOCATIONS } from "@/data/properties";
import { trackClick } from "@/lib/tracking";

export const Route = createFileRoute("/properties")({
  head: () => ({
    meta: [
      { title: "Our Properties | Mamarihle Holdings – Property Rentals" },
      {
        name: "description",
        content:
          "Explore Mamarihle Holdings residential rental properties in White City, Vusimuzi, and Mhluzi.",
      },
      { property: "og:title", content: "Our Properties | Mamarihle Holdings" },
      {
        property: "og:description",
        content:
          "Browse our three residential rental locations separately: White City, Vusimuzi, and Mhluzi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PropertiesPage,
});

function PropertiesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <GoldParticles density={22} />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
            Our Properties
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-ivory sm:text-5xl">
            Three Residential Locations
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/80">
            Each location displays its own accommodation listings separately. Exact street addresses
            are shared privately once a viewing enquiry is confirmed.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {PROPERTY_LOCATIONS.map((location) => (
              <a
                key={location.slug}
                href={`#${location.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-charcoal-deep/70 px-4 py-2 text-xs font-medium text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-charcoal-deep"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {location.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="divide-y divide-border/80">
        {PROPERTY_LOCATIONS.map((location, index) => {
          const rooms = getRoomsByLocation(location.slug);
          const availableCount = rooms.filter((r) => r.availability === "available").length;
          const hasConfirmedStatuses = rooms.some((r) => r.availability !== "unconfirmed");

          return (
            <RevealSection
              key={location.slug}
              id={location.slug}
              className={index % 2 === 1 ? "bg-secondary/40" : "bg-background"}
            >
              <div className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-gold uppercase">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      Location 0{index + 1}
                    </span>
                    <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                      {location.name}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {location.summary}
                    </p>
                    <p className="mt-2 text-xs font-medium text-charcoal">
                      {location.generalAreaNote} · {location.indicativeRange}
                    </p>
                    {location.standardFacilities.length > 0 && (
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                        Every {location.name} room includes: {location.standardFacilities.join(", ")}.
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                    <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-medium text-charcoal">
                      {hasConfirmedStatuses
                        ? `${availableCount} of ${rooms.length} rooms available`
                        : "Contact us to confirm availability"}
                    </span>
                    <Button asChild variant="outlineGold" size="sm">
                      <Link
                        to="/rooms"
                        search={{ location: location.slug }}
                        onClick={() => trackClick(`Filter ${location.name} Rooms`)}
                      >
                        Filter {location.name} Rooms
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-2">
                  {rooms.map((room) => (
                    <RoomCard key={room.id} room={room} />
                  ))}
                </div>
              </div>
            </RevealSection>
          );
        })}
      </div>
    </>
  );
}