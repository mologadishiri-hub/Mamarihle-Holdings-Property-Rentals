import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { GoldParticles } from "@/components/GoldParticles";
import { RevealSection } from "@/components/RevealSection";
import {
  BUSINESS_CONTACT,
  PROPERTY_LOCATIONS,
  RENTAL_PROCESS_STEPS,
  type LocationSlug,
} from "@/data/properties";
import { submitViewingAppointment } from "@/lib/viewings.functions";
import {
  VIEWING_TIME_SLOTS,
  getTodayIsoDate,
  validateViewingAppointment,
} from "@/lib/viewings.validation";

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
      { title: "Book a Viewing & Contact | Mamarihle Holdings – Property Rentals" },
      {
        name: "description",
        content:
          "Book a room viewing appointment in White City, Vusimuzi, or Mhluzi and learn how renting works with Mamarihle Holdings.",
      },
      { property: "og:title", content: "Book a Viewing & Contact | Mamarihle Holdings" },
      {
        property: "og:description",
        content:
          "Book a room viewing appointment for White City, Vusimuzi, or Mhluzi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { location: initialLocation, room: initialRoom } = Route.useSearch();
  const saveViewing = useServerFn(submitViewingAppointment);
  const todayIso = getTodayIsoDate();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState<string>(initialLocation ?? "white-city");
  const [occupancy, setOccupancy] = useState("Single individual");
  const [roomInterest, setRoomInterest] = useState(initialRoom ?? "");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState<string>(VIEWING_TIME_SLOTS[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const selectedLocationName =
    PROPERTY_LOCATIONS.find((l) => l.slug === location)?.name ?? location;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const payload = {
      fullName,
      phone,
      email,
      locationSlug: location,
      occupancy,
      roomInterest,
      preferredDate,
      preferredTime,
      notes: message,
    };

    const check = validateViewingAppointment(payload, todayIso);
    if (!check.ok) {
      setError(check.error);
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const result = await saveViewing({ data: payload });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setSubmitted(true);
      toast.success("Viewing appointment request saved.");
    } catch {
      setError("Could not submit your viewing request right now. Please try again or reach us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = BUSINESS_CONTACT.whatsappNumber
    ? `https://wa.me/${BUSINESS_CONTACT.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
        `Hello Mamarihle Holdings, I would like to book a room viewing in ${selectedLocationName}${roomInterest ? ` (${roomInterest})` : ""}${preferredDate ? ` on ${preferredDate} (${preferredTime})` : ""}.`,
      )}`
    : null;

  return (
    <>
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <GoldParticles density={22} />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
            Viewing Appointments &amp; Contact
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
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          {/* Viewing Appointment Form */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-charcoal">
              Book a Room Viewing Appointment
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              No upfront payment is required to view a room. Payment happens by bank transfer only
              after viewing and signing a lease agreement.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-xl border border-gold/50 bg-gold/10 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-charcoal">
                      Viewing Request Received, {fullName}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-charcoal/85">
                      Your viewing appointment request for <strong>{selectedLocationName}</strong>
                      {roomInterest ? ` (${roomInterest})` : ""} on{" "}
                      <strong>{preferredDate}</strong> ({preferredTime}) has been saved. Mamarihle
                      Holdings will contact you on <strong>{phone}</strong> to confirm your viewing
                      and share the exact address.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      {whatsappUrl && (
                        <Button asChild variant="gold" size="sm">
                          <a href={whatsappUrl} target="_blank" rel="noreferrer">
                            <MessageCircle className="h-4 w-4" />
                            Follow Up on WhatsApp
                          </a>
                        </Button>
                      )}
                      <Button
                        type="button"
                        variant="outlineGold"
                        size="sm"
                        onClick={() => {
                          setSubmitted(false);
                          setMessage("");
                        }}
                      >
                        Book Another Viewing
                      </Button>
                    </div>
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
                      placeholder="e.g. Single room or couple room"
                      className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted-foreground/70 focus:border-gold focus:outline-hidden focus:ring-2 focus:ring-gold/30"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="preferredDate"
                      className="block text-xs font-semibold text-charcoal"
                    >
                      Preferred Viewing Date *
                    </label>
                    <input
                      id="preferredDate"
                      type="date"
                      required
                      min={todayIso}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-charcoal focus:border-gold focus:outline-hidden focus:ring-2 focus:ring-gold/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="preferredTime"
                      className="block text-xs font-semibold text-charcoal"
                    >
                      Preferred Time Slot *
                    </label>
                    <select
                      id="preferredTime"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-charcoal focus:border-gold focus:outline-hidden focus:ring-2 focus:ring-gold/30"
                    >
                      {VIEWING_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-charcoal">
                    Additional Notes or Questions (Optional)
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your preferred move-in date, budget range, or questions about room facilities..."
                    className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted-foreground/70 focus:border-gold focus:outline-hidden focus:ring-2 focus:ring-gold/30"
                  />
                </div>

                <Button
                  type="submit"
                  variant="gold"
                  size="lg"
                  className="w-full sm:w-auto"
                  disabled={submitting}
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  {submitting ? "Booking Viewing..." : "Book Viewing Appointment"}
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