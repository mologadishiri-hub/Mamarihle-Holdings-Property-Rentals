import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatRand, type RoomListing } from "@/data/properties";
import { cn } from "@/lib/utils";
import { trackClick } from "@/lib/tracking";

interface RoomCardProps {
  room: RoomListing;
}

export function RoomCard({ room }: RoomCardProps) {
  const isAvailable = room.availability === "available";
  const isOccupied = room.availability === "occupied";
  const badgeLabel = isAvailable
    ? "Available"
    : isOccupied
      ? "Occupied"
      : "Contact us to confirm availability.";

  return (
    <article className="mh-card-hover flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <span
          className={cn(
            "inline-flex w-fit rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide",
            isAvailable
              ? "bg-gold text-charcoal-deep uppercase"
              : isOccupied
                ? "border border-taupe/40 bg-charcoal-deep text-ivory uppercase"
                : "border border-gold/45 bg-gold/15 text-charcoal",
          )}
        >
          {badgeLabel}
        </span>

        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-medium tracking-wider text-muted-foreground uppercase">
            <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            {room.locationName}
          </span>
          <p className="font-serif text-2xl font-semibold text-foreground">
            {formatRand(room.monthlyRentZar)}
            <span className="font-sans text-xs font-normal text-muted-foreground"> / month</span>
          </p>
        </div>

        <h3 className="mt-2 font-serif text-xl font-semibold text-foreground">{room.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{room.description}</p>

        <div className="mt-4 flex items-center gap-2 text-xs font-medium text-foreground">
          <Users className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
          <span>Suitable for: {room.occupancy}</span>
        </div>

        <div className="mt-4 border-t border-border/80 pt-4">
          <p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
            {room.facilitiesConfirmed
              ? "Room Facilities (Confirmed)"
              : "Room Facilities (Indicative)"}
          </p>
          <ul className="mt-2 space-y-1.5">
            {room.facilities.map((facility) => (
              <li key={facility} className="flex items-start gap-2 text-xs text-foreground">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                <span>{facility}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2.5 text-[11px] leading-relaxed text-muted-foreground">
            {room.facilitiesNote}
          </p>
        </div>

        <div className="mt-auto pt-5">
          <Button asChild variant={isOccupied ? "outlineGold" : "gold"} className="w-full">
            <Link
              to="/book-a-viewing"
              search={{ location: room.locationSlug, room: room.title }}
              onClick={() => trackClick(isOccupied ? "Register Interest" : "Book a Viewing")}
            >
              {isOccupied ? "Register Interest" : "Book a Viewing"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}