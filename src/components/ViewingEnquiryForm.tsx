import { useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Calendar, CheckCircle2, Info, MessageCircle } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  PROPERTY_LOCATIONS,
  buildWhatsAppUrl,
  getRoomsByLocation,
  type LocationSlug,
} from "@/data/properties";
import { submitViewingAppointment } from "@/lib/viewings.functions";
import { trackClick } from "@/lib/tracking";
import {
  PREFERRED_CONTACT_METHODS,
  VIEWING_TIME_SLOTS,
  getTodayIsoDate,
  validateViewingAppointment,
} from "@/lib/viewings.validation";

type ViewingEnquiryFormProps = {
  initialLocation?: LocationSlug | undefined;
  initialRoom?: string | undefined;
};

export function ViewingEnquiryForm({ initialLocation, initialRoom }: ViewingEnquiryFormProps) {
  const saveViewing = useServerFn(submitViewingAppointment);
  const todayIso = getTodayIsoDate();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [preferredContactMethod, setPreferredContactMethod] = useState<string>(
    PREFERRED_CONTACT_METHODS[0],
  );
  const [location, setLocation] = useState<LocationSlug>(initialLocation ?? "white-city");
  const [occupancy, setOccupancy] = useState("Single individual");
  const [roomInterest, setRoomInterest] = useState(initialRoom ?? "Any suitable room");
  const [expectedMoveInDate, setExpectedMoveInDate] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState<string>(VIEWING_TIME_SLOTS[0]);
  const [message, setMessage] = useState("");
  const [privacyAcknowledged, setPrivacyAcknowledged] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [formStartedAt] = useState(() => Date.now());
  const [submissionToken] = useState(() => crypto.randomUUID());
  const inFlight = useRef(false);

  const selectedLocationName =
    PROPERTY_LOCATIONS.find((l) => l.slug === location)?.name ?? location;
  const locationRooms = getRoomsByLocation(location);
  const roomOptions = Array.from(
    new Set([
      ...(initialRoom ? [initialRoom] : []),
      ...locationRooms.map((r) => `${r.title} (R${r.monthlyRentZar.toLocaleString("en-ZA")}/month)`),
      "Any suitable room",
    ]),
  );

  const handleLocationChange = (nextLocation: LocationSlug) => {
    setLocation(nextLocation);
    const nextRooms = getRoomsByLocation(nextLocation);
    const nextOptionLabels = nextRooms.map(
      (r) => `${r.title} (R${r.monthlyRentZar.toLocaleString("en-ZA")}/month)`,
    );
    if (roomInterest !== "Any suitable room" && !nextOptionLabels.includes(roomInterest)) {
      setRoomInterest(nextOptionLabels[0] ?? "Any suitable room");
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const payload = {
      fullName,
      phone,
      email,
      preferredContactMethod,
      locationSlug: location,
      occupancy,
      roomInterest,
      expectedMoveInDate,
      preferredDate,
      preferredTime,
      notes: message,
      privacyAcknowledged,
    };

    const check = validateViewingAppointment(payload, todayIso);
    if (!check.ok) {
      setError(check.error);
      return;
    }

    if (inFlight.current) return;
    inFlight.current = true;
    setError(null);
    setSubmitting(true);
    try {
      const result = await saveViewing({
        data: { ...payload, submissionToken, website: honeypot, formStartedAt },
      });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setSubmitted(true);
      toast.success("Viewing enquiry received — pending confirmation by Mamarihle Holdings.");
    } catch {
      setError("Could not submit your viewing request right now. Please try again or reach us on WhatsApp.");
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Hello Mamarihle Holdings, I would like to request a room viewing in ${selectedLocationName}${roomInterest ? ` (${roomInterest})` : ""}${preferredDate ? ` on ${preferredDate} (${preferredTime})` : ""}.`,
  );

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
      <h2 className="font-serif text-2xl font-semibold text-charcoal">
        Book a Room Viewing Appointment
      </h2>
      <p className="mt-1.5 text-sm text-muted-foreground">
        Submit a viewing request below. Appointments are not confirmed until Mamarihle
        Holdings contacts you directly to confirm availability and share the exact address.
      </p>
      <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-gold/40 bg-gold/10 px-3.5 py-2.5 text-xs leading-relaxed text-charcoal">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
        <p>
          This is a viewing enquiry only — please do not submit identity documents, banking
          details, or financial statements here.
        </p>
      </div>

      {submitted ? (
        <div className="mt-8 rounded-xl border border-gold/50 bg-gold/10 p-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
            <div>
              <h3 className="font-serif text-lg font-semibold text-charcoal">
                Viewing Enquiry Received (Pending Confirmation)
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-charcoal/85">
                Thank you, <strong>{fullName}</strong>. Your viewing request for{" "}
                <strong>{selectedLocationName}</strong> ({roomInterest}) on{" "}
                <strong>{preferredDate}</strong> ({preferredTime}) has been recorded. Please
                note that your appointment is <strong>not yet confirmed</strong> — Mamarihle
                Holdings will contact you via <strong>{preferredContactMethod}</strong> (
                {preferredContactMethod === "Email" ? email : phone}) to confirm availability,
                your viewing slot, and the exact address.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {whatsappUrl && (
                  <Button asChild variant="gold" size="sm">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackClick("WhatsApp")}
                    >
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
                    setPrivacyAcknowledged(false);
                  }}
                >
                  Submit Another Enquiry
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label>
              Website
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </label>
          </div>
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
                Full Name and Surname *
              </label>
              <input
                id="fullName"
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Thabo Mokoena"
                className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted-foreground focus:border-gold focus:outline-hidden focus:ring-2 focus:ring-gold/30"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-charcoal">
                Email Address *
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted-foreground focus:border-gold focus:outline-hidden focus:ring-2 focus:ring-gold/30"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="phone" className="block text-xs font-semibold text-charcoal">
                Contact Number (Phone / WhatsApp) *
              </label>
              <input
                id="phone"
                type="tel"
                required
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 083 000 0000"
                className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted-foreground focus:border-gold focus:outline-hidden focus:ring-2 focus:ring-gold/30"
              />
            </div>

            <div>
              <label
                htmlFor="preferredContactMethod"
                className="block text-xs font-semibold text-charcoal"
              >
                Preferred Contact Method *
              </label>
              <select
                id="preferredContactMethod"
                value={preferredContactMethod}
                onChange={(e) => setPreferredContactMethod(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-charcoal focus:border-gold focus:outline-hidden focus:ring-2 focus:ring-gold/30"
              >
                {PREFERRED_CONTACT_METHODS.map((method) => (
                  <option key={method} value={method}>
                    {method}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="location" className="block text-xs font-semibold text-charcoal">
                Preferred Property Location *
              </label>
              <select
                id="location"
                value={location}
                onChange={(e) => handleLocationChange(e.target.value as LocationSlug)}
                className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-charcoal focus:border-gold focus:outline-hidden focus:ring-2 focus:ring-gold/30"
              >
                {PROPERTY_LOCATIONS.map((loc) => (
                  <option key={loc.slug} value={loc.slug}>
                    {loc.name} ({loc.indicativeRange})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="roomInterest"
                className="block text-xs font-semibold text-charcoal"
              >
                Preferred Room Type *
              </label>
              <select
                id="roomInterest"
                value={roomInterest}
                onChange={(e) => setRoomInterest(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-charcoal focus:border-gold focus:outline-hidden focus:ring-2 focus:ring-gold/30"
              >
                {roomOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="occupancy" className="block text-xs font-semibold text-charcoal">
                Occupancy Type *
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
                htmlFor="expectedMoveInDate"
                className="block text-xs font-semibold text-charcoal"
              >
                Expected Move-In Date (Optional)
              </label>
              <input
                id="expectedMoveInDate"
                type="date"
                min={todayIso}
                value={expectedMoveInDate}
                onChange={(e) => setExpectedMoveInDate(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-charcoal focus:border-gold focus:outline-hidden focus:ring-2 focus:ring-gold/30"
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
              Additional Message or Enquiry (Optional)
            </label>
            <textarea
              id="message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share any questions about room facilities, parking, or viewing times..."
              className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted-foreground focus:border-gold focus:outline-hidden focus:ring-2 focus:ring-gold/30"
            />
          </div>

          <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-border bg-background px-3.5 py-3 text-xs leading-relaxed text-charcoal">
            <input
              id="privacyAcknowledged"
              type="checkbox"
              checked={privacyAcknowledged}
              onChange={(e) => setPrivacyAcknowledged(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-border accent-gold"
            />
            <span>
              I acknowledge the{" "}
              <Link
                to="/policies"
                hash="privacy-policy"
                className="font-semibold text-charcoal underline decoration-gold underline-offset-2 hover:text-gold"
              >
                Privacy Notice
              </Link>{" "}
              and consent to Mamarihle Holdings using my details to respond to this viewing
              enquiry. I understand this request does not confirm an appointment or tenancy. *
            </span>
          </label>

          <Button
            type="submit"
            variant="gold"
            size="lg"
            className="w-full sm:w-auto"
            disabled={submitting}
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            {submitting ? "Submitting Request..." : "Request Viewing Appointment"}
          </Button>
        </form>
      )}
    </div>
  );
}
