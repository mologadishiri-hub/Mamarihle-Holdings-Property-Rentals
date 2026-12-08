import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { GoldParticles } from "@/components/GoldParticles";
import { RevealSection } from "@/components/RevealSection";
import { ViewingEnquiryForm } from "@/components/ViewingEnquiryForm";
import { type LocationSlug } from "@/data/properties";

const VALID_LOCATIONS: LocationSlug[] = ["white-city", "vusimuzi", "mhluzi"];

function isLocationSlug(value: unknown): value is LocationSlug {
  return typeof value === "string" && VALID_LOCATIONS.includes(value as LocationSlug);
}

export const Route = createFileRoute("/book-a-viewing")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { location?: LocationSlug; room?: string } => {
    const result: { location?: LocationSlug; room?: string } = {};
    if (isLocationSlug(search["location"])) {
      result.location = search["location"];
    }
    if (typeof search["room"] === "string" && search["room"].trim().length > 0) {
      result.room = search["room"].trim();
    }
    return result;
  },
  head: () => ({
    meta: [
      { title: "Book a Viewing | Mamarihle Holdings – Property Rentals" },
      {
        name: "description",
        content:
          "Submit a room viewing enquiry for White City, Vusimuzi, or Mhluzi. Choose your preferred location, room, date, and time.",
      },
      { property: "og:title", content: "Book a Viewing | Mamarihle Holdings" },
      {
        property: "og:description",
        content:
          "Book a room viewing appointment for White City, Vusimuzi, or Mhluzi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BookAViewingPage,
});

function BookAViewingPage() {
  const { location: initialLocation, room: initialRoom } = Route.useSearch();

  return (
    <>
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <GoldParticles density={22} />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
            Viewing Appointments
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-ivory sm:text-5xl">
            Book a Room Viewing
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/80">
            Choose your preferred location, date, and time to book a room viewing in White City,
            Vusimuzi, or Mhluzi. Exact street addresses are shared once your viewing is confirmed.
          </p>
        </div>
      </section>

      <RevealSection className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <ViewingEnquiryForm initialLocation={initialLocation} initialRoom={initialRoom} />

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Prefer to speak to us first?{" "}
            <Link
              to="/contact"
              className="inline-flex items-center gap-1 font-semibold text-charcoal underline decoration-gold underline-offset-2 transition-colors hover:text-gold"
            >
              See our contact details
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </RevealSection>
    </>
  );
}
