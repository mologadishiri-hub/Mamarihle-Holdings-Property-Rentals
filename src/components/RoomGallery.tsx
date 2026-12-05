import { useState } from "react";
import { Camera, ChevronLeft, ChevronRight } from "lucide-react";
import type { GallerySlide } from "@/data/properties";
import { cn } from "@/lib/utils";

interface RoomGalleryProps {
  slides: GallerySlide[];
  roomTitle: string;
}

export function RoomGallery({ slides, roomTitle }: RoomGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = slides.length;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <div className="group relative aspect-[16/10] w-full overflow-hidden bg-charcoal text-ivory">
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={cn(
              "absolute inset-0 transition-all duration-500 ease-out",
              isActive ? "scale-100 opacity-100" : "pointer-events-none scale-[1.03] opacity-0",
            )}
          >
            {slide.imageUrl ? (
              <img
                src={slide.imageUrl}
                alt={`${roomTitle} — ${slide.viewLabel}`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
            ) : (
              <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-charcoal via-charcoal-deep to-charcoal px-6 text-center">
                <div className="pointer-events-none absolute inset-3 rounded-sm border border-gold/25" />
                <Camera className="mb-2.5 h-6 w-6 text-gold/80" aria-hidden="true" />
                <p className="font-serif text-base font-medium tracking-wide text-ivory">
                  {slide.viewLabel}
                </p>
                <p className="mt-1 max-w-[26ch] text-[11px] leading-relaxed text-taupe">
                  {slide.caption}
                </p>
              </div>
            )}
          </div>
        );
      })}

      {total > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label={`Previous photo for ${roomTitle}`}
            className="absolute top-1/2 left-2.5 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-charcoal-deep/80 text-ivory transition-all duration-200 hover:border-gold hover:bg-gold hover:text-charcoal-deep focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-gold"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label={`Next photo for ${roomTitle}`}
            className="absolute top-1/2 right-2.5 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-charcoal-deep/80 text-ivory transition-all duration-200 hover:border-gold hover:bg-gold hover:text-charcoal-deep focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-gold"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div className="absolute right-0 bottom-2.5 left-0 z-10 flex items-center justify-center gap-1.5">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${slide.viewLabel} (${idx + 1} of ${total})`}
                aria-current={idx === activeIndex ? "true" : undefined}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  idx === activeIndex ? "w-5 bg-gold" : "w-1.5 bg-ivory/45 hover:bg-ivory/80",
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}