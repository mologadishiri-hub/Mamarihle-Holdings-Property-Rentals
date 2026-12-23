import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, MapPin, ShieldCheck, Users } from "lucide-react";
import logoAsset from "@/assets/mamarihle-logo.png.asset.json";
import { Button } from "@/components/ui/button";
import { GoldParticles } from "@/components/GoldParticles";
import { RevealSection } from "@/components/RevealSection";
import { RoomCard } from "@/components/RoomCard";
import { trackClick } from "@/lib/tracking";
import { PROPERTY_LOCATIONS, RENTAL_PROCESS_STEPS, ROOM_LISTINGS } from "@/data/properties";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mamarihle Holdings | Affordable Accommodation. A Place to Call Home." },
      {
        name: "description",
        content:
          "Affordable residential rental accommodation for single individuals and couples across White City, Vusimuzi, and Mhluzi.",
      },
      { property: "og:title", content: "Mamarihle Holdings | Property Rentals" },
      {
        property: "og:description",
        content:
          "Affordable Accommodation. A Place to Call Home. Browse accommodation in White City, Vusimuzi, and Mhluzi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const featuredRooms = PROPERTY_LOCATIONS.map((loc) =>
    ROOM_LISTINGS.find((room) => room.locationSlug === loc.slug),
  ).filter((room): room is NonNullable<typeof room> => Boolean(room));

  return (
    <>
      {/* Refined Hero Section */}
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <GoldParticles density={34} />
        <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,color-mix(in_oklab,var(--gold)_16%,transparent),transparent_65%)]" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-gold uppercase">
                Mamarihle Holdings · Property Rentals
              </p>
              <h1 className="mt-4 font-serif text-4xl leading-[1.12] font-semibold text-ivory sm:text-5xl lg:text-6xl">
                Affordable Accommodation. <span className="italic text-gold-soft">A Place to Call Home.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">
                We provide well-maintained, affordable residential rooms for single working individuals and couples
                across White City, Vusimuzi, and Mhluzi—with clear monthly rentals from R1200 to R2,600.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button asChild variant="gold" size="lg">
                  <Link to="/rooms" onClick={() => trackClick("Browse Available Rooms")}>
                    Browse Available Rooms
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outlineIvory" size="lg">
                  <Link to="/book-a-viewing" onClick={() => trackClick("Book a Viewing")}>
                    Book a Viewing
                  </Link>
                </Button>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="mh-logo-float w-full max-w-md">
                <div className="mh-logo-aura" aria-hidden="true" />
                <div className="mh-logo-card rounded-2xl border border-gold/40 bg-ivory p-8 sm:p-10">
                  <div className="relative mx-auto w-full max-w-[300px]">
                    <img
                      src={logoAsset.url}
                      alt="Mamarihle Holdings — Affordable Accommodation. A Place to Call Home."
                      className="mx-auto block w-full object-contain mix-blend-multiply"
                    />
                    <div className="mh-logo-shimmer-zone" aria-hidden="true">
                      <span className="mh-logo-shimmer-band" />
                    </div>
                  </div>
                  <div className="mh-gold-rule my-6" />
                  <div className="grid grid-cols-3 gap-2 text-center text-charcoal">
                    <div>
                      <p className="font-serif text-xl font-semibold">3</p>
                      <p className="text-[11px] font-medium text-muted-foreground">Locations</p>
                    </div>
                    <div>
                      <p className="font-serif text-xl font-semibold">R1200+</p>
                      <p className="text-[11px] font-medium text-muted-foreground">Monthly Rent</p>
                    </div>
                    <div>
                      <p className="font-serif text-xl font-semibold">1–2</p>
                      <p className="text-[11px] font-medium text-muted-foreground">Occupants</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento-Style Showcase: Locations & Accommodation Overview */}
      <RevealSection className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
              Accommodation Across Three Communities
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Explore our residential rental locations separately and view clear room facilities before enquiring.
            </p>
          </div>
          <Button asChild variant="outlineGold">
            <Link to="/properties" onClick={() => trackClick("View All Locations")}>
              View All Locations
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-6">
          {/* Bento Tile 1: White City (Wide Feature) */}
          <Link
            to="/rooms"
            search={{ location: "white-city" }}
            onClick={() => trackClick("View rooms")}
            className="mh-bento-tile group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-charcoal p-7 text-ivory md:col-span-4"
          >
            <GoldParticles density={14} />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-gold uppercase">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Location 01
              </span>
              <h3 className="mt-3 font-serif text-3xl font-semibold text-ivory">{PROPERTY_LOCATIONS[0]?.name}</h3>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-ivory/80">{PROPERTY_LOCATIONS[0]?.summary}</p>
            </div>
            <div className="relative z-10 mt-8 flex items-center justify-between border-t border-gold/25 pt-4 text-xs font-medium text-gold-soft">
              <span>{PROPERTY_LOCATIONS[0]?.indicativeRange}</span>
              <span className="inline-flex items-center gap-1 transition-transform duration-200 group-hover:translate-x-1">
                View rooms <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>

          {/* Bento Tile 2: Who We Serve */}
          <div className="mh-bento-tile flex flex-col justify-between rounded-2xl border border-border bg-card p-7 md:col-span-2">
            <div>
              <Users className="h-6 w-6 text-gold" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-2xl font-semibold text-charcoal">Built for Everyday Living</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                Tailored for single working individuals, couples, and residents relocating to White City, Vusimuzi, or
                Mhluzi.
              </p>
            </div>
            <p className="mt-6 border-t border-border pt-4 text-xs font-medium text-charcoal">
              Honest room descriptions — no assumed facilities.
            </p>
          </div>

          {/* Bento Tile 3: Vusimuzi */}
          <Link
            to="/rooms"
            search={{ location: "vusimuzi" }}
            onClick={() => trackClick("Explore Vusimuzi")}
            className="mh-bento-tile group flex flex-col justify-between rounded-2xl border border-border bg-card p-7 md:col-span-3"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-gold uppercase">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Location 02
              </span>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-charcoal">{PROPERTY_LOCATIONS[1]?.name}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{PROPERTY_LOCATIONS[1]?.summary}</p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs font-medium text-charcoal">
              <span className="text-muted-foreground">{PROPERTY_LOCATIONS[1]?.indicativeRange}</span>
              <span className="inline-flex items-center gap-1 text-charcoal transition-transform duration-200 group-hover:translate-x-1">
                Explore <ArrowRight className="h-3.5 w-3.5 text-gold" />
              </span>
            </div>
          </Link>

          {/* Bento Tile 4: Mhluzi */}
          <Link
            to="/rooms"
            search={{ location: "mhluzi" }}
            onClick={() => trackClick("Explore Mhluzi")}
            className="mh-bento-tile group flex flex-col justify-between rounded-2xl border border-border bg-card p-7 md:col-span-3"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-gold uppercase">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Location 03
              </span>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-charcoal">{PROPERTY_LOCATIONS[2]?.name}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{PROPERTY_LOCATIONS[2]?.summary}</p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs font-medium text-charcoal">
              <span className="text-muted-foreground">{PROPERTY_LOCATIONS[2]?.indicativeRange}</span>
              <span className="inline-flex items-center gap-1 text-charcoal transition-transform duration-200 group-hover:translate-x-1">
                Explore <ArrowRight className="h-3.5 w-3.5 text-gold" />
              </span>
            </div>
          </Link>
        </div>
      </RevealSection>

      {/* Featured Accommodation Preview */}
      <RevealSection className="border-y border-border/80 bg-secondary/45">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">Featured Accommodation</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Confirmed monthly rentals and facilities for each area, with room availability updated as rooms become
                available.
              </p>
            </div>
            <Button asChild variant="charcoal">
              <Link to="/rooms" onClick={() => trackClick("See All Rooms")}>
                See All Rooms
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        </div>
      </RevealSection>

      {/* How Renting Works: Viewing to Keys */}
      <RevealSection className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">How Renting Works</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              View first, then apply directly — payment is made by bank transfer only after your lease agreement is
              signed.
            </p>
          </div>
          <Button asChild variant="outlineGold">
            <Link to="/book-a-viewing" onClick={() => trackClick("Book a Viewing")}>
              Book a Viewing
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {RENTAL_PROCESS_STEPS.map((item) => (
            <li key={item.step} className="flex flex-col rounded-xl border border-border bg-card p-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-charcoal font-serif text-sm font-semibold text-gold">
                0{item.step}
              </span>
              <h3 className="mt-4 font-serif text-lg font-semibold text-charcoal">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ol>
      </RevealSection>

      {/* Closing Call-to-Action Band */}
      <RevealSection className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="relative overflow-hidden rounded-2xl border border-gold/35 bg-charcoal px-6 py-12 text-center text-ivory sm:px-12 sm:py-16">
          <GoldParticles density={18} />
          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="mx-auto mb-4 flex items-center justify-center gap-4 text-xs font-medium text-gold-soft">
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="h-4 w-4 text-gold" aria-hidden="true" />
                Transparent Listings
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-gold" aria-hidden="true" />
                Direct Enquiries
              </span>
            </div>
            <h2 className="font-serif text-3xl font-semibold text-ivory sm:text-4xl">
              Looking for Affordable Monthly Accommodation?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ivory/80 sm:text-base">
              Tell us your preferred area and occupancy requirements, and we will guide you on current availability and
              viewing arrangements.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button asChild variant="gold" size="lg">
                <Link to="/contact" onClick={() => trackClick("Contact & Enquire")}>
                  Contact & Enquire
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outlineIvory" size="lg">
                <Link to="/about">Learn About Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </RevealSection>
    </>
  );
}
