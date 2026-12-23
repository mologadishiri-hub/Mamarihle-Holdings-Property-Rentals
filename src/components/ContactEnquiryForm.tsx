import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PROPERTY_LOCATIONS, ROOM_LISTINGS } from "@/data/properties";
import { trackEnquiry } from "@/lib/tracking";

const ROOM_TYPES = Array.from(new Set(ROOM_LISTINGS.map((room) => room.title)));
const FIELD_CLASSNAME =
  "mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted-foreground focus:border-gold focus:outline-hidden focus:ring-2 focus:ring-gold/30";

export function ContactEnquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState("");
  const [room, setRoom] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (website.trim().length > 0) return;

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!phone.trim()) {
      setError("Please enter your phone or WhatsApp number.");
      return;
    }
    if (!area) {
      setError("Please select an area.");
      return;
    }
    if (!room) {
      setError("Please select a room type.");
      return;
    }

    trackEnquiry({
      name: name.trim(),
      phone: phone.trim(),
      area,
      room,
      message: message.trim(),
    });

    setName("");
    setPhone("");
    setArea("");
    setRoom("");
    setMessage("");
    setWebsite("");
    setError(null);
    setSubmitted(true);
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-6 sm:p-7">
      <h2 className="font-serif text-xl font-semibold text-charcoal">Send an Enquiry</h2>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
        Tell us which area and room type you are interested in, and we will get back to you.
      </p>

      {submitted ? (
        <div
          role="status"
          className="mt-6 rounded-xl border border-gold/50 bg-gold/10 p-5 text-charcoal"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
            <p className="text-sm leading-relaxed">
              Thank you! We have received your enquiry and will get back to you soon.
            </p>
          </div>
          <Button
            type="button"
            variant="outlineGold"
            size="sm"
            className="mt-4"
            onClick={() => setSubmitted(false)}
          >
            Send Another Enquiry
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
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
              <label htmlFor="contact-name" className="block text-xs font-semibold text-charcoal">
                Name *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                maxLength={100}
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className={FIELD_CLASSNAME}
              />
            </div>
            <div>
              <label htmlFor="contact-phone" className="block text-xs font-semibold text-charcoal">
                Phone or WhatsApp Number *
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                required
                maxLength={50}
                autoComplete="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className={FIELD_CLASSNAME}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-area" className="block text-xs font-semibold text-charcoal">
                Area *
              </label>
              <select
                id="contact-area"
                name="area"
                required
                value={area}
                onChange={(event) => setArea(event.target.value)}
                className={FIELD_CLASSNAME}
              >
                <option value="">Select an area</option>
                {PROPERTY_LOCATIONS.map((location) => (
                  <option key={location.slug} value={location.name}>
                    {location.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="contact-room" className="block text-xs font-semibold text-charcoal">
                Room Type *
              </label>
              <select
                id="contact-room"
                name="room"
                required
                value={room}
                onChange={(event) => setRoom(event.target.value)}
                className={FIELD_CLASSNAME}
              >
                <option value="">Select a room type</option>
                {ROOM_TYPES.map((roomType) => (
                  <option key={roomType} value={roomType}>
                    {roomType}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-semibold text-charcoal">
              Message (Optional)
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={3}
              maxLength={1000}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className={FIELD_CLASSNAME}
            />
          </div>

          <div>
            <Button type="submit" variant="gold" size="lg" className="w-full sm:w-auto">
              <Send className="h-4 w-4" aria-hidden="true" />
              Send Enquiry
            </Button>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              We will only use your details to reply to your enquiry.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
