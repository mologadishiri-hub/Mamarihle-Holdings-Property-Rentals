# Mamarihle Holdings – Property Rentals

**Affordable Accommodation. A Place to Call Home.**

**Published Website:** https://mamarihle-stays-and-stories.lovable.app

## Business Concept

Mamarihle Holdings is a South African residential property rental business offering well-maintained, affordable monthly accommodation for single working individuals, couples, and residents relocating to three communities:

- **White City** — R1,600 – R2,400 / month
- **Vusimuzi** — R700 – R1,400 / month
- **Mhluzi** — R2,400 – R2,500 / month (confirmed standard facilities in every room: private shower, private toilet, built-in wardrobe, and kitchenette)

Overall published monthly rental range: **R700 – R2,500 per month**.

No online card payments are processed on the website. Prospective tenants follow a direct five-step process: book a room viewing appointment, send a copy of their ID if interested after viewing, receive and sign the drafted rental lease agreement, pay via bank transfer once the signed lease is returned, and receive their keys once payment is confirmed.

## Website Purpose

The website provides an elegant, mobile-friendly online presence where prospective tenants can:

- Explore Mamarihle Holdings' three residential locations and monthly rental bands.
- Review room options, occupancy suitability, and confirmed or indicative room facilities.
- Request a room viewing appointment online or follow up directly via WhatsApp, phone, or email.
- Read draft website, privacy (POPIA), and residential rental policy summaries before enquiring.

## Main Features

- **Brand-faithful visual identity**: Deep Charcoal (`#252B35`), Champagne Gold (`#C6A56B`), Warm Sand (`#EAE3D8`), Soft Ivory (`#F7F2E9`), Dark Charcoal (`#41444A`), and Muted Taupe (`#C9BDAE`), paired with **Playfair Display** headings and **Montserrat** body and UI typography.
- **Subtle, accessible motion**: Hero logo aura and shimmer, lightweight canvas champagne-gold particles and bubbles (`GoldParticles`), scroll-reveal sections (`RevealSection`), and a global seamless right-to-left animated typography ticker (`BrandTicker`) in the footer — all respecting `prefers-reduced-motion`.
- **Multi-page navigation**: Home (`/`), About Us (`/about`), Our Properties (`/properties`), Available Rooms (`/rooms`), Book a Viewing & Contact (`/contact`), and Privacy, Website Terms & Rental Policies (`/policies`).
- **Viewing Appointment Enquiry Form**: Client- and server-validated viewing enquiry form storing submissions in the `viewing_appointments` database table via a TanStack Start server function, with POPIA privacy acknowledgement and clear pending-confirmation wording.
- **Direct Contact Links**: Standard encoded WhatsApp click-to-chat (`https://wa.me/27834418192?text=...`), clickable `tel:` links (`+27 83 441 8192` and `+27 83 761 4882`), and clickable `mailto:` link (`ngwana.matabane@gmail.com`).
- **South African Draft Policy Directory**: Eight organised policy sections covering Privacy (POPIA), Website Terms & Conditions, Viewing & Booking, Rental Application & Screening, Payments & Deposits, Maintenance & Repairs, House Rules, and Complaints & Dispute Resolution.

## Technologies Used

- **Framework**: [TanStack Start v1](https://tanstack.com/start) (React 19, TanStack Router, TanStack Query, SSR & Server Functions)
- **Build Tool**: Vite 8 & TypeScript 5
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`, CSS custom properties in `src/styles.css`), Radix UI primitives, Lucide icons, Sonner toast notifications
- **Database & Backend**: Lovable Cloud (PostgreSQL database accessed via `@supabase/supabase-js` inside server functions, with Drizzle Kit SQL migrations under `drizzle/migrations/`)
- **Testing**: Vitest & Testing Library (`src/test/`)

## Project Structure

```text
src/
├── assets/                  # CDN asset pointers (Mamarihle Holdings logo)
├── components/
│   ├── BrandTicker.tsx      # Reusable animated global footer typography ticker
│   ├── GoldParticles.tsx    # Lightweight background gold particle & bubble canvas
│   ├── RevealSection.tsx    # Scroll-triggered section reveal wrapper
│   ├── RoomCard.tsx         # Room listing card with pricing, facilities, and viewing CTA
│   ├── SiteLayout.tsx       # Shared sticky header, mobile drawer, and 3-section global footer
│   └── ui/                  # Shared styled UI primitives (buttons, toaster, etc.)
├── data/
│   ├── policies.ts          # Structured draft policy content for /policies
│   └── properties.ts        # Centralised locations, room listings, contact details, and 5-step process
├── integrations/supabase/   # Auto-generated database clients and TypeScript schema types
├── lib/
│   ├── viewings.functions.ts   # TanStack Start server function saving viewing enquiries
│   └── viewings.validation.ts  # Shared client & server enquiry validation
├── routes/
│   ├── __root.tsx           # Root HTML document, Google Fonts, SiteLayout shell, Toaster
│   ├── index.tsx            # Home page (hero, Bento locations, featured rooms, 5-step process)
│   ├── about.tsx            # About Us, mission, vision, tenant commitments
│   ├── properties.tsx       # Properties grouped by White City, Vusimuzi, and Mhluzi
│   ├── rooms.tsx            # Filterable room listings across all 3 locations
│   ├── contact.tsx          # Viewing enquiry form, contact details, WhatsApp, 5-step process
│   └── policies.tsx         # 8-section Privacy, Website Terms, and Rental Policies directory
├── styles.css               # Tailwind v4 theme tokens, utility classes, and keyframe animations
└── test/                    # Vitest unit and routing tests
drizzle/migrations/          # Versioned PostgreSQL migrations for viewing_appointments
```

## Local Development Setup

Requires Node.js 20+ (or Bun).

```sh
git clone <this-repository-url>
cd <repository-name>
npm install
npm run dev
```

Run automated tests:

```sh
npm test
```

## Integrations & Outstanding Limitations

- **Viewing Enquiry Storage**: Enquiries submitted via `/contact` are stored in the `public.viewing_appointments` table in the Lovable Cloud backend (accessible via the Lovable Backend Database panel).
- **Email Notifications**: Automatic owner email alerts on new viewing submissions are not yet configured because a verified custom sending email domain has not been set up. Owners currently review enquiries in the Backend Database panel or receive follow-ups directly via WhatsApp, phone, or email.
- **Property Photos**: Genuine property photographs have not yet been supplied; listings intentionally display clean text-only cards rather than fictional or stock photographs.
- **Room Availability & Indicative Facilities**: Availability currently displays *"Contact us to confirm availability."* until confirmed per room by the owner. White City and Vusimuzi facilities remain labelled as indicative until confirmed per room.
- **Legal Review**: The draft policies on `/policies` require business-owner confirmation (for any business registration details, Information Officer details, deposit terms, payment dates, notice periods, and property-specific house rules) and independent South African legal review.
- **Environment Configuration**: `.env` contains only public client-side publishable configuration generated by Lovable Cloud — no private API keys, service-role keys, or database passwords are committed to this repository.
