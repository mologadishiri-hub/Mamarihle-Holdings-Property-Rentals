import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";
import { GoldParticles } from "@/components/GoldParticles";
import { RevealSection } from "@/components/RevealSection";
import {
  BUSINESS_CONTACT,
  PROPERTY_LOCATIONS,
  RENTAL_PROCESS_STEPS,
  buildWhatsAppUrl,
} from "@/data/properties";
import { trackClick } from "@/lib/tracking";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Mamarihle Holdings | Phone, WhatsApp & Email – Property Rentals" },
      {
        name: "description",
        content:
          "Contact Mamarihle Holdings by phone, WhatsApp, or email about room availability and viewings in White City, Vusimuzi, or Mhluzi.",
      },
      { property: "og:title", content: "Contact Mamarihle Holdings" },
      {
        property: "og:description",
        content:
          "Reach Mamarihle Holdings directly by phone, WhatsApp, or email about rooms in White City, Vusimuzi, and Mhluzi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Mamarihle Holdings, I would like to enquire about room availability and booking a viewing.",
  );

  return (
    <>
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <GoldParticles density={22} />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
            Contact Us
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-ivory sm:text-5xl">
            Contact Mamarihle Holdings
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/80">
            Reach Mamarihle Holdings directly by phone, WhatsApp, or email about room
            availability, viewings, and rental enquiries in White City, Vusimuzi, and Mhluzi.
          </p>
        </div>
      </section>

      <RevealSection className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Business Contact Information */}
          <div className="rounded-2xl border border-border bg-charcoal p-6 text-ivory sm:p-7">
            <h2 className="font-serif text-xl font-semibold text-ivory">
              Business Contact Information
            </h2>
            <p className="mt-1.5 text-xs text-taupe">
              Reach Mamarihle Holdings directly by phone, WhatsApp, or email.
            </p>

            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <p className="text-xs text-taupe">Primary Phone &amp; WhatsApp</p>
                  {BUSINESS_CONTACT.phoneDisplay ? (
                    <a
                      href={`tel:${BUSINESS_CONTACT.phoneDisplay.replace(/\s+/g, "")}`}
                      onClick={() => trackClick("Phone")}
                      className="font-medium text-ivory transition-colors hover:text-gold"
                    >
                      {BUSINESS_CONTACT.phoneDisplay}
                    </a>
                  ) : (
                    <p className="font-medium text-ivory">Business phone number pending</p>
                  )}
                  {BUSINESS_CONTACT.altPhoneDisplay && (
                    <div className="mt-1.5">
                      <p className="text-xs text-taupe">Alternative Phone</p>
                      <a
                        href={`tel:${BUSINESS_CONTACT.altPhoneDisplay.replace(/\s+/g, "")}`}
                        onClick={() => trackClick("Alternative Phone")}
                        className="font-medium text-ivory transition-colors hover:text-gold"
                      >
                        {BUSINESS_CONTACT.altPhoneDisplay}
                      </a>
                    </div>
                  )}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <p className="text-xs text-taupe">Email</p>
                  {BUSINESS_CONTACT.email ? (
                    <a
                      href={`mailto:${BUSINESS_CONTACT.email}`}
                      onClick={() => trackClick("Email")}
                      className="break-all font-medium text-ivory transition-colors hover:text-gold"
                    >
                      {BUSINESS_CONTACT.email}
                    </a>
                  ) : (
                    <p className="font-medium text-ivory">Business email address pending</p>
                  )}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <p className="text-xs text-taupe">Enquiry Hours</p>
                  <p className="font-medium text-ivory">{BUSINESS_CONTACT.officeHours}</p>
                </div>
              </li>
            </ul>

            <div className="mt-6 border-t border-gold/25 pt-5">
              {whatsappUrl ? (
                <Button asChild variant="gold" className="w-full">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackClick("WhatsApp")}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Enquire on WhatsApp
                  </a>
                </Button>
              ) : (
                <div className="space-y-2">
                  <Button type="button" variant="outlineIvory" className="w-full" disabled>
                    <MessageCircle className="h-4 w-4 text-gold" />
                    WhatsApp Enquiry (Number Pending)
                  </Button>
                  <p className="text-center text-[11px] text-taupe">
                    Activates automatically once the official WhatsApp number is provided.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* General Property Locations */}
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-7">
            <h2 className="font-serif text-xl font-semibold text-charcoal">
              General Property Locations
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              For resident privacy and security, exact street addresses are not published online
              and are provided directly when arranging a viewing.
            </p>
            <ul className="mt-4 space-y-3">
              {PROPERTY_LOCATIONS.map((loc) => (
                <li
                  key={loc.slug}
                  className="flex items-start gap-2.5 rounded-lg border border-border/80 bg-background px-3.5 py-3"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-charcoal">{loc.name}</p>
                    <p className="text-xs text-muted-foreground">{loc.indicativeRange}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </RevealSection>

      <RevealSection className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20">
        <ContactEnquiryForm />
      </RevealSection>

      {/* How Renting Works: 5-Step Process */}
      <RevealSection className="border-t border-border/80 bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            How Renting Works
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            No online payments are taken on this website. Follow these five straightforward steps
            from viewing a room to receiving your keys.
          </p>

          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {RENTAL_PROCESS_STEPS.map((item) => (
              <li
                key={item.step}
                className="flex flex-col rounded-xl border border-border bg-card p-5"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-charcoal font-serif text-sm font-semibold text-gold">
                  0{item.step}
                </span>
                <h3 className="mt-4 font-serif text-lg font-semibold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </RevealSection>
    </>
  );
}
