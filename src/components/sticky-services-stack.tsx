"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { cn } from "@/lib/utils";

const SERVICE_MEDIA: Record<string, { tag: string; src: string; alt: string }> = {
  cosmetic: {
    tag: "Cosmetic",
    src: "/images/services/cosmetic-crown.jpg",
    alt: "Precision porcelain dental crown and ceramic restoration model",
  },
  implants: {
    tag: "Implants",
    src: "/images/services/implants.jpg",
    alt: "3D titanium dental implant cross-section model",
  },
  orthodontics: {
    tag: "Aligners",
    src: "/images/services/orthodontics.jpg",
    alt: "Clear Invisalign aligner tray held above its case",
  },
  preventive: {
    tag: "Preventive",
    src: "/images/services/preventive.jpg",
    alt: "Before and after clean bright teeth comparison",
  },
  specialized: {
    tag: "Specialized",
    src: "/images/clinic/central-clinic.jpg",
    alt: "Sunlit Smile Concepts dental bay and equipment suite",
  },
};

export function StickyServicesStack() {
  const categories = CLINIC_INFO.serviceCategories;
  const [active, setActive] = useState(0);
  const current = categories[active];
  const currentMedia = SERVICE_MEDIA[current.slug] ?? SERVICE_MEDIA.specialized;

  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20 lg:py-24">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-primary">
            Multi-specialty care
          </p>
          <h2 className="text-3xl sm:text-[2.5rem] font-semibold leading-[1.12] tracking-[-0.025em] text-foreground">
            Connected treatments under one roof
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Select a specialty to preview procedures, care focus, and studio
            capabilities.
          </p>
        </div>
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 rounded-xl border border-border-strong bg-white px-4 py-2 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-secondary shrink-0"
        >
          View all treatments
          <ArrowUpRight className="h-4 w-4 text-primary" strokeWidth={1.6} />
        </Link>
      </div>

      {/* Architectural Sprintcart-style Interactive Switcher (no scroll trap) */}
      <div className="grid gap-5 lg:grid-cols-12 items-stretch">
        {/* Left: Specialty selector list */}
        <div className="lg:col-span-5 flex flex-col gap-2.5" role="tablist" aria-label="Dental specialties">
          {categories.map((cat, i) => {
            const isActive = i === active;
            const media = SERVICE_MEDIA[cat.slug] ?? SERVICE_MEDIA.specialized;

            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(i)}
                className={cn(
                  "flex w-full items-center justify-between gap-4 rounded-xl border px-5 py-4 text-left transition-colors duration-150",
                  isActive
                    ? "border-border-accent bg-soft-teal text-foreground shadow-[0_2px_8px_rgba(20,24,22,0.035)]"
                    : "border-border bg-white text-muted-foreground hover:border-border-strong hover:text-foreground"
                )}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "text-xs font-medium tabular-nums",
                        isActive ? "text-primary" : "text-muted-foreground"
                      )}
                    >
                      0{i + 1}
                    </span>
                    <span className="text-[11px] font-medium text-muted-foreground">
                      {media.tag}
                    </span>
                  </div>
                  <p
                    className={cn(
                      "mt-1 truncate text-base font-medium",
                      isActive ? "text-foreground" : "text-foreground/85"
                    )}
                  >
                    {cat.title}
                  </p>
                </div>

                <span
                  className={cn(
                    "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-xs transition-colors duration-150",
                    isActive
                      ? "border-primary/25 bg-white text-primary"
                      : "border-border bg-secondary text-muted-foreground"
                  )}
                >
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Crisp 12px live preview panel */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-border bg-white p-5 sm:p-7 shadow-[0_2px_8px_rgba(20,24,22,0.035)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full flex-col justify-between gap-6"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-border bg-secondary">
                <Image
                  src={currentMedia.src}
                  alt={currentMedia.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-lg border border-border-accent bg-soft-teal px-2.5 py-1 text-xs font-medium text-primary">
                    {currentMedia.tag}
                  </span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {current.treatments.length} specialized procedures
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">
                    {current.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {current.short}
                  </p>
                </div>

                {/* Quick procedure checklist */}
                <ul className="grid gap-2 sm:grid-cols-2 pt-2 border-t border-border">
                  {current.treatments.map((t) => (
                    <li
                      key={t.name}
                      className="flex items-center gap-2 text-xs sm:text-sm text-foreground/90"
                    >
                      <Check
                        className="h-3.5 w-3.5 text-primary shrink-0"
                        strokeWidth={2}
                      />
                      <span className="truncate">{t.name}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <Link
                    href={`/services#${current.slug}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-primary-dark"
                  >
                    Explore {currentMedia.tag.toLowerCase()} care
                    <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
