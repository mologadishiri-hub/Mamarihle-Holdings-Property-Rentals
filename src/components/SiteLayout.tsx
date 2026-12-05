import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import logoAsset from "@/assets/mamarihle-logo.png.asset.json";
import { Button } from "@/components/ui/button";
import { PROPERTY_LOCATIONS } from "@/data/properties";

const NAV_LINKS = [
  { to: "/", label: "Home", exact: true },
  { to: "/about", label: "About Us", exact: false },
  { to: "/properties", label: "Our Properties", exact: false },
  { to: "/rooms", label: "Available Rooms", exact: false },
  { to: "/contact", label: "Contact", exact: false },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/80 bg-ivory/95 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6 lg:flex lg:justify-between">
          <Link
            to="/"
            className="flex min-w-0 items-center gap-3 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-gold"
            onClick={() => setMobileOpen(false)}
          >
            <img
              src={logoAsset.url}
              alt="Mamarihle Holdings logo"
              className="h-11 w-auto shrink-0 object-contain mix-blend-multiply sm:h-12"
            />
            <div className="min-w-0">
              <p className="truncate font-serif text-base font-semibold tracking-wide text-charcoal sm:text-lg">
                Mamarihle Holdings
              </p>
              <p className="truncate text-[10px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
                Property Rentals
              </p>
            </div>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.exact }}
                activeProps={{
                  className:
                    "text-charcoal font-semibold after:scale-x-100 after:opacity-100",
                }}
                inactiveProps={{
                  className:
                    "text-muted-foreground hover:text-charcoal after:scale-x-0 after:opacity-0 hover:after:scale-x-100 hover:after:opacity-60",
                }}
                className="relative py-1 text-sm transition-colors after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:origin-left after:bg-gold after:transition-all after:duration-200"
              >
                {item.label}
              </Link>
            ))}
            <Button asChild variant="gold" size="sm">
              <Link to="/contact">Book a Viewing</Link>
            </Button>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border text-charcoal transition-colors hover:border-gold hover:bg-gold/10 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile"
            className="border-t border-border/80 bg-ivory px-4 pt-2 pb-5 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: item.exact }}
                  activeProps={{ className: "bg-gold/15 text-charcoal font-semibold" }}
                  inactiveProps={{ className: "text-muted-foreground hover:bg-secondary/70" }}
                  className="rounded-md px-3 py-2.5 text-sm transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-3">
                <Button asChild variant="gold" className="w-full">
                  <Link to="/contact" onClick={() => setMobileOpen(false)}>
                    Book a Viewing
                  </Link>
                </Button>
              </div>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-gold/25 bg-charcoal text-ivory">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <div className="inline-flex items-center gap-3 rounded-lg bg-ivory px-3.5 py-2">
                <img
                  src={logoAsset.url}
                  alt="Mamarihle Holdings logo"
                  className="h-10 w-auto object-contain mix-blend-multiply"
                />
                <span className="font-serif text-base font-semibold text-charcoal">
                  Mamarihle Holdings
                </span>
              </div>
              <p className="mt-4 font-serif text-base italic text-gold-soft">
                Affordable Accommodation. A Place to Call Home.
              </p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-taupe">
                Providing accessible residential accommodation for single individuals and couples
                across White City, Vusimuzi, and Mhluzi.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-base font-semibold text-ivory">Navigation</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-taupe">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="transition-colors hover:text-gold">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-base font-semibold text-ivory">Property Areas</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-taupe">
                {PROPERTY_LOCATIONS.map((loc) => (
                  <li key={loc.slug}>
                    <Link
                      to="/rooms"
                      search={{ location: loc.slug }}
                      className="transition-colors hover:text-gold"
                    >
                      {loc.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-taupe/80">
                Monthly rentals: R700 – R2,500 across White City, Vusimuzi, and Mhluzi.
              </p>
            </div>
          </div>

          <div className="mh-gold-rule mt-10" />
          <div className="mt-6 flex flex-col items-start justify-between gap-2 text-xs text-taupe sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Mamarihle Holdings – Property Rentals.</p>
            <p>Sample listings shown where final room details are pending.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}