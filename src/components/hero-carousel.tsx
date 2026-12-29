"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface HeroSlide {
  src: string;
  alt: string;
  caption?: string;
}

const DEFAULT_SLIDES: HeroSlide[] = [
  {
    src: "/images/hero/patient-01.jpg",
    alt: "Dr. Nitesh Motwani and team with a smiling guest at Smile Concepts",
  },
  {
    src: "/images/hero/patient-02.jpg",
    alt: "Happy patient with Dr. Nitesh Motwani at Smile Concepts",
  },
  {
    src: "/images/hero/patient-03.jpg",
    alt: "Dr. Nitesh Motwani with a smiling guest in front of the clinic wall",
  },
  {
    src: "/images/hero/patient-04.jpg",
    alt: "Smile Concepts doctors welcoming happy guests at the clinic",
  },
  {
    src: "/images/hero/patient-05.jpg",
    alt: "Dr. Nitesh Motwani with a smiling guest at Smile Concepts Mumbai",
  },
  {
    src: "/images/hero/patient-06.jpg",
    alt: "Dr. Nitesh Motwani with guests in the Smile Concepts lounge",
  },
  {
    src: "/images/hero/patient-07.jpg",
    alt: "Dr. Nitesh Motwani and guest by the clinic awards shelf",
  },
];

interface HeroCarouselProps {
  slides?: HeroSlide[];
  intervalMs?: number;
}

export function HeroCarousel({
  slides = DEFAULT_SLIDES,
  intervalMs = 4500,
}: HeroCarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = slides.length;
  const goTo = (next: number) => setIndex((next + count) % count);

  useEffect(() => {
    if (paused || count <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [paused, count, intervalMs]);

  const current = slides[index];

  return (
    <div
      className="group relative overflow-hidden rounded-xl border border-border bg-card shadow-[0_4px_20px_rgba(20,24,22,0.06)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Smile Concepts featured highlights"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.src}
            initial={{ opacity: 0.25, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.25, scale: 0.99 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={current.src}
              alt={current.alt}
              fill
              priority={index === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle bottom gradient for dots readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/35 to-transparent"
        />

        {/* Prev / Next buttons */}
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white/90 text-foreground backdrop-blur-sm shadow-sm opacity-0 transition-opacity duration-150 group-hover:opacity-100 focus:opacity-100 hover:bg-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white/90 text-foreground backdrop-blur-sm shadow-sm opacity-0 transition-opacity duration-150 group-hover:opacity-100 focus:opacity-100 hover:bg-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}

        {/* Dot indicators */}
        {count > 1 && (
          <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-lg bg-ink/45 px-2.5 py-1.5 backdrop-blur-xs">
            {slides.map((slide, i) => {
              const active = i === index;
              return (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "h-2 rounded-full transition-[width,background-color] duration-200",
                    active
                      ? "w-5 bg-accent"
                      : "w-2 bg-white/65 hover:bg-white"
                  )}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
