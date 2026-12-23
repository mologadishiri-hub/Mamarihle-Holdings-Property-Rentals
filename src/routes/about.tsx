import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, HeartHandshake, Home, ShieldCheck } from "lucide-react";
import logoAsset from "@/assets/mamarihle-logo.png.asset.json";
import { Button } from "@/components/ui/button";
import { GoldParticles } from "@/components/GoldParticles";
import { RevealSection } from "@/components/RevealSection";
import { trackClick } from "@/lib/tracking";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Mamarihle Holdings – Property Rentals" },
      {
        name: "description",
        content:
          "Learn about Mamarihle Holdings, our mission, vision, and commitment to affordable residential accommodation in White City, Vusimuzi, and Mhluzi.",
      },
      { property: "og:title", content: "About Us | Mamarihle Holdings" },
      {
        property: "og:description",
        content:
          "Our mission, vision, and commitment to providing affordable, welcoming residential accommodation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const COMMITMENTS = [
  {
    icon: Home,
    title: "Accessible Monthly Pricing",
    description:
      "Monthly rentals from R1,200 to R2,500, with a clear price band published for every location and the facilities listed for each room.",
  },
  {
    icon: ShieldCheck,
    title: "Honest Room Information",
    description:
      "Every listing reflects the actual room and its specific facilities—no assumptions, no hidden surprises.",
  },
  {
    icon: HeartHandshake,
    title: "Respectful Tenant Support",
    description:
      "Clear communication from first enquiry through viewing and move-in, designed for working individuals and couples.",
  },
  {
    icon: Compass,
    title: "Built to Grow with Our Community",
    description:
      "Currently serving White City, Vusimuzi, and Mhluzi, with room to welcome additional properties and areas over time.",
  },
];

function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <GoldParticles density={22} />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">About Us</p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold text-ivory sm:text-5xl">
            A Place to Call Home, Built on Affordability and Care
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/80">
            Mamarihle Holdings provides practical, well-kept residential accommodation for single
            individuals, couples, and residents relocating to White City, Vusimuzi, and Mhluzi.
          </p>
        </div>
      </section>

      <RevealSection className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-charcoal">Our Mission</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                To offer clean, dependable, and fairly priced residential accommodation where
                working individuals and couples feel respected, informed, and settled from day one.
              </p>
            </div>
            <div className="mh-gold-rule" />
            <div>
              <h2 className="font-serif text-3xl font-semibold text-charcoal">Our Vision</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                To be a trusted local name in affordable residential rentals—expanding thoughtfully
                across communities while upholding transparent room descriptions and attentive
                property management.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm sm:p-10">
            <img
              src={logoAsset.url}
              alt="Mamarihle Holdings logo"
              className="mx-auto w-full max-w-[260px] object-contain mix-blend-multiply"
            />
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Serving tenants across <strong className="text-charcoal">White City</strong>,{" "}
              <strong className="text-charcoal">Vusimuzi</strong>, and{" "}
              <strong className="text-charcoal">Mhluzi</strong>.
            </p>
          </div>
        </div>
      </RevealSection>

      <RevealSection className="border-t border-border/80 bg-secondary/45">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            Our Commitment to Tenants
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {COMMITMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="mh-card-hover rounded-xl border border-border bg-card p-6 sm:p-7"
                >
                  <Icon className="h-6 w-6 text-gold" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-xl font-semibold text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Button asChild variant="gold" size="lg">
              <Link to="/rooms" onClick={() => trackClick("View Available Rooms")}>
                View Available Rooms
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outlineGold" size="lg">
              <Link to="/properties" onClick={() => trackClick("Explore Our Locations")}>
                Explore Our Locations
              </Link>
            </Button>
          </div>
        </div>
      </RevealSection>
    </>
  );
}