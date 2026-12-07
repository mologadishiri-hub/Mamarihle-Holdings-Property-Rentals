import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight, FileText, ShieldCheck } from "lucide-react";
import { GoldParticles } from "@/components/GoldParticles";
import { RevealSection } from "@/components/RevealSection";
import { Button } from "@/components/ui/button";
import { POLICY_SECTIONS } from "@/data/policies";

export const Route = createFileRoute("/policies")({
  head: () => ({
    meta: [
      { title: "Policies, Privacy & Rental Terms | Mamarihle Holdings – Property Rentals" },
      {
        name: "description",
        content:
          "Draft Privacy Policy, Website Terms and Conditions, Viewing Policy, Rental Application, Payment Information, Maintenance, House Rules, and Dispute Resolution for Mamarihle Holdings.",
      },
      { property: "og:title", content: "Policies, Privacy & Rental Terms | Mamarihle Holdings" },
      {
        property: "og:description",
        content:
          "Review Mamarihle Holdings website policies, POPIA privacy information, and residential rental guidelines.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PoliciesPage,
});

function PoliciesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <GoldParticles density={20} />
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
            Policies &amp; Legal Information
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold text-ivory sm:text-5xl">
            Privacy, Website Terms &amp; Rental Policies
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/80">
            Clear draft guidance on how Mamarihle Holdings handles viewing enquiries, personal
            information, and residential rental processes in South Africa.
          </p>
        </div>
      </section>

      <RevealSection className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        {/* Draft & Legal Review Notice */}
        <div className="flex items-start gap-3 rounded-xl border border-gold/50 bg-gold/10 p-5 text-sm leading-relaxed text-charcoal">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
          <div className="space-y-1.5">
            <p className="font-semibold">
              Important Notice: Draft Policy Wording — Not a Substitute for a Written Lease
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
              These policies are appropriately qualified draft summaries prepared with reference to
              applicable South African legislation (including POPIA, the Rental Housing Act, the PIE
              Act, and the Consumer Protection Act where applicable). Specific operational terms
              require confirmation by the business owner and independent South African legal review.{" "}
              <strong className="text-charcoal">
                Website policies do not replace a signed written rental lease agreement.
              </strong>
            </p>
          </div>
        </div>

        {/* Quick Section Index */}
        <nav
          aria-label="Policy sections"
          className="mt-8 rounded-2xl border border-border bg-card p-5 sm:p-6"
        >
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-gold uppercase">
            <FileText className="h-4 w-4" aria-hidden="true" />
            Policy Directory
          </div>
          <ol className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {POLICY_SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="flex items-baseline gap-2 rounded-lg border border-border/80 bg-background px-3 py-2 text-xs font-medium text-charcoal transition-colors hover:border-gold hover:text-charcoal-deep"
                >
                  <span className="font-serif text-sm font-semibold text-gold">
                    0{section.number}
                  </span>
                  <span>{section.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Policy Sections */}
        <div className="mt-10 space-y-6">
          {POLICY_SECTIONS.map((section) => (
            <article
              key={section.id}
              id={section.id}
              className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs font-semibold tracking-wider text-gold uppercase">
                  Policy 0{section.number}
                </span>
                {section.legislationNote && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    {section.legislationNote}
                  </span>
                )}
              </div>

              <h2 className="mt-2 font-serif text-2xl font-semibold text-charcoal sm:text-3xl">
                {section.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {section.summary}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-border/80 pt-5 text-sm leading-relaxed text-charcoal">
                {section.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 rounded-lg border border-border/80 bg-background px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                <strong className="text-charcoal">Owner Confirmation &amp; Legal Review:</strong>{" "}
                {section.reviewNote}
              </p>
            </article>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-gold/35 bg-charcoal p-6 text-ivory sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-ivory">
              Questions About Our Viewing or Rental Process?
            </h2>
            <p className="mt-1.5 text-sm text-ivory/80">
              Reach Mamarihle Holdings directly or submit a room viewing enquiry.
            </p>
          </div>
          <Button asChild variant="gold" size="lg" className="shrink-0">
            <Link to="/contact">
              Contact &amp; Book Viewing
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </RevealSection>
    </>
  );
}