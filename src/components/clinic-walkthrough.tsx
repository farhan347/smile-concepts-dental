"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ClinicRoom {
  id: string;
  step: string;
  label: string;
  subtitle: string;
  highlights: string[];
  src: string;
  alt: string;
}

/* Exact order requested: 1, 3, 2, 4, 5, 6 */
const ROOMS: ClinicRoom[] = [
  {
    id: "room-entrance",
    step: "01",
    label: "Entrance",
    subtitle: "Step inside our Lokhandwala studio — calm from the very first door.",
    highlights: ["2nd Floor · 201", "Vastu Precinct", "Easy access"],
    src: "/images/clinic/entrance.jpg",
    alt: "Smile Concepts Dental Clinic entrance on 2nd Floor, 201",
  },
  {
    id: "room-reception",
    step: "02",
    label: "Reception",
    subtitle: "Thoughtful hospitality, vertical greenery, and zero clinical rush.",
    highlights: ["Warm welcome", "Digital check-in", "Biophilic wall"],
    src: "/images/clinic/reception.jpg",
    alt: "Bright reception desk with vertical greenery at Smile Concepts",
  },
  {
    id: "room-lounge",
    step: "03",
    label: "Lounge",
    subtitle: "Plush teal seating and natural daylight — designed to unwind, never wait.",
    highlights: ["Daylight lounge", "Quiet acoustics", "Botanical suite"],
    src: "/images/clinic/sitting-area.jpg",
    alt: "Calm sitting lounge with teal sofas and botanical wallpaper",
  },
  {
    id: "room-central",
    step: "04",
    label: "Central Clinic",
    subtitle: "Spacious, sunlit multi-specialty bays built for clarity and precision.",
    highlights: ["Multi-bay studio", "Natural light", "Swiss hygiene"],
    src: "/images/clinic/central-clinic.jpg",
    alt: "Sunlit central dental clinic bays with warm wood floors",
  },
  {
    id: "room-aesthetics",
    step: "05",
    label: "Aesthetics",
    subtitle: "Private care rooms crafted for relaxed cosmetic and skin treatments.",
    highlights: ["Private room", "Derma chair", "Comfort-first"],
    src: "/images/clinic/derma-chair.jpg",
    alt: "Private electric derma chair suite with botanical wall",
  },
  {
    id: "room-implant",
    step: "06",
    label: "Implant Suite",
    subtitle: "Our dedicated surgical and cosmetic suite with daylight balcony views.",
    highlights: ["OSSTEM suite", "Balcony light", "Sterile bay"],
    src: "/images/clinic/implant-room.jpg",
    alt: "Implant and cosmetic dental suite with natural window light",
  },
];

export function ClinicWalkthrough() {
  const [activeId, setActiveId] = useState(ROOMS[0].id);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const navRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const reducedMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -50% 0px",
        threshold: 0,
      }
    );

    ROOMS.forEach((room) => {
      const el = sectionRefs.current[room.id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Keep the active room pill centered inside the mobile sticky horizontal bar
  useEffect(() => {
    const nav = navRef.current;
    const btn = tabRefs.current[activeId];
    if (!nav || !btn || window.innerWidth >= 1024) return;

    const targetLeft =
      btn.offsetLeft - nav.clientWidth / 2 + btn.offsetWidth / 2;
    nav.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [activeId]);

  const scrollToRoom = (id: string) => {
    const el = sectionRefs.current[id];
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveId(id);
  };

  return (
    <section
      aria-label="Clinic walkthrough"
      className="bg-background border-b border-border py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-border">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-primary">Tour our clinic</p>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-foreground leading-[1.06]">
              Walk through Smile Concepts
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground max-w-xs">
            Six calm spaces in Lokhandwala, designed from the entrance to our
            implant suite.
          </p>
        </div>

        {/* Sticky Sidebar Rail + Natural Scrolling Chapters */}
        <div className="grid lg:grid-cols-12 gap-0">
          {/* Left sticky navigation rail (sticky horizontal bar on mobile/tablet too) */}
          <aside className="sticky top-20 z-20 -mx-5 px-5 sm:-mx-8 sm:px-8 py-3 bg-background/95 backdrop-blur-sm border-b border-border lg:static lg:z-auto lg:mx-0 lg:px-0 lg:py-0 lg:bg-transparent lg:backdrop-blur-none lg:border-b-0 lg:border-r lg:border-border lg:pr-6 lg:pt-10 lg:col-span-3">
            <nav
              ref={navRef}
              aria-label="Clinic rooms"
              className="lg:sticky lg:top-28 flex lg:flex-col gap-2 overflow-x-auto no-scrollbar"
            >
              {ROOMS.map((room) => {
                const isActive = room.id === activeId;
                return (
                  <button
                    key={room.id}
                    ref={(el) => {
                      tabRefs.current[room.id] = el;
                    }}
                    type="button"
                    onClick={() => scrollToRoom(room.id)}
                    className={cn(
                      "group flex min-h-[40px] items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors duration-150 whitespace-nowrap shrink-0",
                      isActive
                        ? "font-medium text-foreground bg-soft-teal border border-border-accent lg:border-transparent lg:bg-transparent"
                        : "font-normal text-muted-foreground border border-transparent hover:text-foreground"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-1.5 w-1.5 rounded-full transition-[opacity,transform,background-color] duration-200",
                        isActive
                          ? "bg-primary opacity-100 scale-100"
                          : "bg-border-strong opacity-0 scale-50 group-hover:opacity-60"
                      )}
                    />
                    <span>{room.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Right natural-scrolling room chapters */}
          <div className="lg:col-span-9 lg:pl-10 divide-y divide-border">
            {ROOMS.map((room, i) => (
              <motion.article
                key={room.id}
                id={room.id}
                ref={(el) => {
                  sectionRefs.current[room.id] = el;
                }}
                initial={
                  reducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0.25, y: 18 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="scroll-mt-36 lg:scroll-mt-24 py-10 lg:py-12 first:pt-8 lg:first:pt-10 last:pb-4 space-y-6"
              >
                {/* Chapter header row */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-2 max-w-lg">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-xs font-medium text-muted-foreground tabular-nums">
                        [{room.step}]
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-foreground">
                        {room.label}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                      {room.subtitle}
                    </p>
                  </div>

                  {/* Right tags column */}
                  <div className="md:text-right space-y-1.5 shrink-0">
                    <p className="text-[11px] font-medium text-muted-foreground">
                      Inside this space
                    </p>
                    <div className="flex flex-wrap md:justify-end gap-1.5">
                      {room.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-border bg-white px-2.5 py-1 text-xs font-medium text-foreground/85"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Large crisp HD photo */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-secondary shadow-[0_2px_12px_rgba(20,24,22,0.04)]">
                  <Image
                    src={room.src}
                    alt={room.alt}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 1024px) 100vw, 68vw"
                    className="object-cover"
                  />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
