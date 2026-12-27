import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import collectionTalisman from "@/assets/carousel/Emerald Gold Consultant Bonus Poster.png";
import heroSnowglobe from "@/assets/carousel/7-Day Jewelry Order Challenge.png";
import modelCollection from "@/assets/carousel/Flip Box Challenge_ Win Big, Earn Bigger.png";
import modelLook from "@/assets/carousel/Daily Cash-In Bonus Collection.png";

/**
 * Drop generated banners into src/assets/event/ named
 * event-banner-1.png, event-banner-2.png, event-banner-3.png, event-banner-4.png
 * (any image extension works). They are picked up automatically in filename order.
 */
const generatedBanners = Object.entries(
    import.meta.glob("../../assets/event/event-banner-*.{png,jpg,jpeg,webp,avif}", {
        eager: true,
        query: "?url",
        import: "default",
    })
)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, url]) => url as string);

const fallbackBanners = [
    modelLook,
    collectionTalisman,
    modelCollection,
    heroSnowglobe,
];

const slides = generatedBanners.length > 0 ? generatedBanners : fallbackBanners;
const AUTOPLAY_MS = 4500;

const Event: React.FC = () => {
    const [current, setCurrent] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const touchStartX = useRef<number | null>(null);
    const count = slides.length;

    const goTo = useCallback(
        (index: number) => {
            setCurrent(((index % count) + count) % count);
        },
        [count]
    );

    const goNext = useCallback(() => goTo(current + 1), [current, goTo]);
    const goPrev = useCallback(() => goTo(current - 1), [current, goTo]);

    useEffect(() => {
        if (isPaused || count <= 1) return;
        const timer = window.setInterval(goNext, AUTOPLAY_MS);
        return () => window.clearInterval(timer);
    }, [goNext, isPaused, count]);

    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStartX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(delta) > 40) {
            if (delta < 0) goNext();
            else goPrev();
        }
        touchStartX.current = null;
    };

    return (
        <div className="min-h-screen bg-white text-luxury-ink">
            {/* Editorial Title */}
            <header className="border-b border-luxury-border px-5 py-6 text-center">
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-luxury-muted mb-2">
                    Events
                </p>
                <h1
                    className="text-[26px] font-light uppercase tracking-[0.08em] text-luxury-ink"
                    style={{ fontFamily: "var(--font-serif)" }}
                >
                    Event Gallery
                </h1>
            </header>

            {/* Full-bleed Banner Slider */}
            <section
                aria-label="Event Gallery slides"
                className="relative mx-auto w-full max-w-[500px] aspect-[4/5] overflow-hidden bg-[#F5F4F2] select-none"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onKeyDown={(e) => {
                    if (e.key === "ArrowRight") goNext();
                    if (e.key === "ArrowLeft") goPrev();
                }}
                tabIndex={0}
            >
                {slides.map((src, index) => (
                    <img
                        key={src}
                        src={src}
                        alt={`Event Gallery banner ${index + 1}`}
                        aria-hidden={index !== current}
                        className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-out ${index === current
                            ? "opacity-100 scale-100"
                            : "opacity-0 scale-[1.03] pointer-events-none"
                            }`}
                    />
                ))}

                {/* Subtle bottom scrim for control legibility */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />

                {/* Previous / Next */}
                {count > 1 && (
                    <>
                        <button
                            type="button"
                            onClick={goPrev}
                            aria-label="Previous banner"
                            className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-luxury-ink backdrop-blur-sm transition hover:bg-white cursor-pointer"
                        >
                            <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                        <button
                            type="button"
                            onClick={goNext}
                            aria-label="Next banner"
                            className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-luxury-ink backdrop-blur-sm transition hover:bg-white cursor-pointer"
                        >
                            <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                    </>
                )}

                {/* Dots & Counter */}
                <div className="absolute inset-x-0 bottom-5 flex items-center justify-center">
                    <div className="flex items-center gap-2">
                        {slides.map((src, index) => (
                            <button
                                key={src}
                                type="button"
                                onClick={() => goTo(index)}
                                aria-label={`Go to banner ${index + 1}`}
                                aria-current={index === current}
                                className={`h-[3px] transition-all duration-300 cursor-pointer ${index === current
                                    ? "w-7 bg-white"
                                    : "w-3 bg-white/50 hover:bg-white/80"
                                    }`}
                            />
                        ))}
                    </div>
                    <span className="absolute right-5 text-[10px] tracking-[0.18em] text-white/90 tabular-nums">
                        {String(current + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                    </span>
                </div>
            </section>
        </div>
    );
};

export default Event;
