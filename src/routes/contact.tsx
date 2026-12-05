import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { GoldParticles } from "@/components/GoldParticles";
import { RevealSection } from "@/components/RevealSection";
import {
  BUSINESS_CONTACT,
  PROPERTY_LOCATIONS,
  type LocationSlug,
} from "@/data/properties";

const VALID_LOCATIONS: LocationSlug[] = ["white-city", "vusimuzi", "mhluzi"];

function isLocationSlug(value: unknown): value is LocationSlug {
  return typeof value === "string" && VALID_LOCATIONS.includes(value as LocationSlug);
}

export const Route = createFileRoute("/contact")({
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
      { title: "Contact & Enquiries | Mamarihle Holdings – Property Rentals" },
      {
        name: "description",
        content:
          "Enquire about residential accommodation in White City, Vusimuzi, or Mhluzi with Mamarihle Holdings.",
      },
      { property: "og:title", content: "Contact & Enquiries | Mamarihle Holdings" },
      {
        property: "og:description",
        content:
          "Send a rental enquiry or request viewing details for White City, Vusimuzi, and Mhluzi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { location: initialLocation, room: initialRoom } = Route.useSearch();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState<string>(initialLocation ?? "white-city");
  const [occupancy, setOccupancy] = useState("Single individual");
  const [roomInterest, setRoomInterest] = useState(initialRoom ?? "");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      setError("Please enter your full name and a contact phone number.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 7) {
      setError("Please enter a valid contact phone number.");
      return;
    }
    setError(null);
    setSubmitted(true);
    toast.success("Enquiry recorded in preview mode.");
  };

  const whatsappUrl = BUSINESS_CONTACT.whatsappNumber
    ? `https://wa.me/${BUSINESS_CONTACT.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
        `Hello Mamarihle Holdings, I would like to enquire about accommodation${roomInterest ? ` (${roomInterest})` : ""}.`,
      )}`
    : null;

  return (
    <>
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <GoldParticles density={22} />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
            Contact & Enquiries
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-ivory sm:text-5xl">
            Enquire About Accommodation
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/80">
            Complete the form below to ask about room availability, facilities, or viewing
            arrangements across White City, Vusimuzi, and Mhluzi.
          </p>
        </div>
      </section>

      <RevealSection className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          {/* Enquiry Form */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-charcoal">
              Rental Enquiry Form
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Let us know which area and room type you are interested in.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-xl border border-gold/50 bg-gold/10 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-charcoal">
                      Thank you, {fullName}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-charcoal/85">
                      Your enquiry for{" "}
                      <strong>
                        {PROPERTY_LOCATIONS.find((l) => l.slug === location)?.name ?? location}
                      </strong>
                      {roomInterest ? ` (${roomInterest})` : ""} has been captured in this preview.
                      Once your official email or WhatsApp routing is connected, enquiries will be
                      delivered directly to Mamarihle Holdings.
                    </p>
                    <Button
                      type="button"
                      variant="outlineGold"
                      size="sm"
                      className="mt-4"
                      onClick={() => {
                        setSubmitted(false);
                        setMessage("");
                      }}
                    >
                      Send Another Enquiry
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                {error && (
                  <div
                    role="alert"
                    className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs font-medium text-destructive"
                  >
                    {error}
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-semibold text-charcoal">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted-foreground/70 focus:border-gold focus:outline-hidden focus:ring-2 focus:ring-gold/30"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-charcoal">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 072 000 0000"
                      className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted-foreground/70 focus:border-gold focus:outline-hidden focus:ring-2 focus:ring-gold/30"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-charcoal">
                      Email Address (Optional)
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted-foreground/70 focus:border-gold focus:outline-hidden focus:ring-2 focus:ring-gold/30"
                    />
                  </div>

                  <div>
                    <label htmlFor="location" className="block text-xs font-semibold text-charcoal">
                      Preferred Location
                    </label>
                    <select
                      id="location"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-charcoal focus:border-gold focus:outline-hidden focus:ring-2 focus:ring-gold/30"
                    >
                      {PROPERTY_LOCATIONS.map((loc) => (
                        <option key={loc.slug} value={loc.slug}>
                          {loc.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="occupancy" className="block text-xs font-semibold text-charcoal">
                      Occupancy Type
                    </label>
                    <select
                      id="occupancy"
                      value={occupancy}
                      onChange={(e) => setOccupancy(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-charcoal focus:border-gold focus:outline-hidden focus:ring-2 focus:ring-gold/30"
                    >
                      <option value="Single individual">Single individual</option>
                      <option value="Couple">Couple</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="roomInterest"
                      className="block text-xs font-semibold text-charcoal"
                    >
                      Room of Interest (Optional)
                    </label>
                    <input
                      id="roomInterest"
                      type="text"
                      value={roomInterest}
                      onChange={(e) => setRoomInterest(e.target.value)}
                      placeholder="e.g. Single room or couple suite"
                      className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted-foreground/70 focus:border-gold focus:outline-hidden focus:ring-2 focus:ring-gold/30"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-charcoal">
                    Message / Questions
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your preferred move-in date, budget range, or questions about room facilities..."
                    className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted-foreground/70 focus:border-gold focus:outline-hidden focus:ring-2 focus:ring-gold/30"
                  />
                </div>

                <Button type="submit" variant="gold" size="lg" className="w-full sm:w-auto">
                  Submit Rental Enquiry
                </Button>
              </form>
            )}
          </div>

          {/* Business Details & General Area Info */}
          <div className="space-y-6">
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
                    <a href={whatsappUrl} target="_blank" rel="noreferrer">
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
        </div>
      </RevealSection>
    </>
  );
}