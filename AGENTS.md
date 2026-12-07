<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project Architecture

- **Centralized rental catalogue (`src/data/properties.ts`)**: All locations, room listings, availability statuses, gallery slides, and business contact fields live in one typed module so new locations or rooms can be added and updated without touching page components.
- **Multi-page TanStack Router structure**: Home (`/`), About Us (`/about`), Our Properties (`/properties`), Available Rooms (`/rooms`), and Contact & Enquiries (`/contact`) are separate routes sharing the `SiteLayout` shell in `src/routes/__root.tsx`, using typed search parameters to pre-fill room enquiries.

- **Booking-form abuse rules live in `src/lib/viewings.guard.ts`** (pure, unit-tested); the server function enforces honeypot/min-fill-time, hashed-IP rate limits via the locked `admit_viewing_attempt` DB function (atomic; service_role only) (never from forwarded headers; lookups and writes fail closed), and one-time `submission_token` dedupe. Why: the hosting has no built-in rate limiter, and keeping the rules pure keeps them testable.
