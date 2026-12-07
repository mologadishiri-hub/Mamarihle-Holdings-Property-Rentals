const TICKER_ITEMS = [
  { text: "MH", style: "gold" as const },
  { text: "MAMARIHLE HOLDINGS", style: "solid" as const },
  { text: "PROPERTY RENTALS", style: "outline" as const },
  { text: "AFFORDABLE ACCOMMODATION", style: "solid" as const },
  { text: "A PLACE TO CALL HOME.", style: "outline" as const },
];

function TickerSequence({ hidden }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
    >
      {TICKER_ITEMS.map((item) => (
        <span
          key={item.text}
          className="inline-flex shrink-0 items-center gap-6 sm:gap-8"
        >
          <span
            className={
              item.style === "gold"
                ? "font-serif text-2xl font-semibold tracking-[0.14em] text-gold sm:text-3xl lg:text-4xl"
                : item.style === "outline"
                  ? "mh-ticker-outline font-serif text-2xl font-semibold tracking-[0.1em] sm:text-3xl lg:text-4xl"
                  : "font-serif text-2xl font-semibold tracking-[0.08em] text-ivory sm:text-3xl lg:text-4xl"
            }
          >
            {item.text}
          </span>
          <span className="text-lg text-gold sm:text-xl" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

/** Reusable seamless right-to-left brand typography ticker for the global footer. */
export function BrandTicker() {
  return (
    <div
      aria-label="Mamarihle Holdings — Property Rentals, Affordable Accommodation, A Place to Call Home"
      className="relative w-full overflow-hidden border-y border-gold/25 bg-charcoal-deep py-6 select-none sm:py-7"
    >
      <div className="mh-ticker-track">
        <TickerSequence />
        <TickerSequence hidden />
      </div>
    </div>
  );
}