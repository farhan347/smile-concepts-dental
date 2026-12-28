"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { cn } from "@/lib/utils";

const SERVICE_MEDIA: Record<string, { tag: string; src: string; alt: string }> = {
  cosmetic: {
    tag: "Cosmetic",
    src: "/images/services/cosmetic.jpg",
    alt: "Bright natural smile makeover and porcelain veneers",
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
  const count = categories.length;

  const stageRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<Array<HTMLElement | null>>([]);

  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  activeRef.current = active;

  const positionText = (immediate = false) => {
    const card = cardsRef.current[activeRef.current];
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!card || !viewport || !track) return;

    const shift =
      window.innerWidth < 1024
        ? -card.offsetTop
        : viewport.clientHeight / 2 - card.offsetTop - card.offsetHeight / 2;

    if (immediate) track.style.transition = "none";
    track.style.transform = `translate3d(0, ${shift}px, 0)`;
    if (immediate) {
      void track.offsetHeight;
      track.style.transition = "";
    }
  };

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => positionText(true);
    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    ro.observe(track);
    if (document.fonts?.ready) {
      document.fonts.ready.then(measure);
    }
    measure();

    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    positionText();
  }, [active]);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const stage = stageRef.current;
      const sticky = stickyRef.current;
      if (!stage || !sticky) return;

      const r = stage.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(sticky).top) || 0;
      const range = Math.max(1, r.height - sticky.offsetHeight);
      const progress = Math.min(1, Math.max(0, (top - r.top) / range));
      const next = Math.min(count - 1, Math.floor(progress * count));
      setActive(next);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [count]);

  const jumpTo = (idx: number) => {
    const stage = stageRef.current;
    const sticky = stickyRef.current;
    if (!stage || !sticky) return;

    const r = stage.getBoundingClientRect();
    const stickyTop = parseFloat(getComputedStyle(sticky).top) || 0;
    const stageDocTop = window.scrollY + r.top;
    const range = Math.max(1, stage.offsetHeight - sticky.offsetHeight);
    const targetProgress = (idx + 0.5) / count;

    window.scrollTo({
      top: stageDocTop - stickyTop + range * targetProgress,
      behavior: "smooth",
    });
  };

  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20 lg:py-24">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-primary-dark">
            Multi-specialty care
          </p>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-ink">
            Treatments under one quiet roof
          </h2>
        </div>
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-dark hover:text-ink transition-colors duration-150 shrink-0"
        >
          View all treatments
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
        </Link>
      </div>

      {/* Scroll-Driven Dual-Pane Scene (Recurly Launch functionality in Smile Concepts theme) */}
      <div ref={stageRef} className="relative h-[320vh] sm:h-[340vh]">
        <div
          ref={stickyRef}
          className="sticky top-24 rounded-2xl border border-border bg-white p-5 sm:p-8 lg:p-10 shadow-[0_8px_30px_rgba(15,36,35,0.05)]"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 items-center">
            {/* Left: Crossfading real dental photo frame */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-secondary">
                {categories.map((cat, i) => {
                  const media =
                    SERVICE_MEDIA[cat.slug] ?? SERVICE_MEDIA.specialized;
                  const isActive = active === i;
                  return (
                    <div
                      key={cat.slug}
                      aria-hidden={!isActive}
                      className={cn(
                        "absolute inset-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        isActive
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-[1.03] pointer-events-none"
                      )}
                    >
                      <Image
                        src={media.src}
                        alt={isActive ? media.alt : ""}
                        fill
                        priority={i === 0}
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-cover"
                      />
                    </div>
                  );
                })}

                {/* Quiet step pill */}
                <div className="absolute left-3.5 top-3.5 rounded-[8px] border border-white/25 bg-ink/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs tabular-nums">
                  0{active + 1} / 0{count} ·{" "}
                  {(SERVICE_MEDIA[categories[active].slug] ?? SERVICE_MEDIA.specialized).tag}
                </div>
              </div>
            </div>

            {/* Right: Gliding vertical text viewport */}
            <div className="lg:col-span-6 flex flex-col">
              <div
                ref={viewportRef}
                className="relative h-[220px] sm:h-[260px] lg:h-[380px] overflow-hidden"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent, black 16%, black 84%, transparent)",
                  maskImage:
                    "linear-gradient(to bottom, transparent, black 16%, black 84%, transparent)",
                }}
              >
                <div
                  ref={trackRef}
                  className="will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  {categories.map((cat, i) => {
                    const isActive = active === i;
                    const dist = Math.abs(active - i);
                    const opacity = isActive ? 1 : dist === 1 ? 0.3 : 0.1;
                    const media =
                      SERVICE_MEDIA[cat.slug] ?? SERVICE_MEDIA.specialized;

                    return (
                      <article
                        key={cat.slug}
                        ref={(el) => {
                          cardsRef.current[i] = el;
                        }}
                        style={{ opacity }}
                        className="py-5 sm:py-6 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      >
                        <button
                          type="button"
                          onClick={() => jumpTo(i)}
                          className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
                        >
                          <p className="text-xs font-medium text-primary-dark tabular-nums">
                            0{i + 1} · {media.tag}
                          </p>
                          <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-ink">
                            {cat.title}
                          </h3>
                        </button>

                        <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground max-w-md">
                          {cat.short}
                        </p>

                        <div
                          className={cn(
                            "mt-4 flex flex-wrap items-center gap-5",
                            !isActive && "pointer-events-none"
                          )}
                        >
                          <span className="text-xs text-muted-foreground tabular-nums">
                            {cat.treatments.length} procedures
                          </span>
                          <Link
                            href={`/services#${cat.slug}`}
                            tabIndex={isActive ? 0 : -1}
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-dark hover:text-ink transition-colors duration-150"
                          >
                            Explore treatments
                            <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>

              {/* Clickable step rail */}
              <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-border pt-4">
                {categories.map((cat, i) => {
                  const media =
                    SERVICE_MEDIA[cat.slug] ?? SERVICE_MEDIA.specialized;
                  const isActive = active === i;
                  return (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => jumpTo(i)}
                      className={cn(
                        "rounded-[8px] px-2.5 py-1 text-[11px] font-medium transition-colors duration-150 tabular-nums",
                        isActive
                          ? "bg-ink text-white"
                          : "bg-secondary text-muted-foreground hover:text-ink"
                      )}
                    >
                      0{i + 1} {media.tag}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
