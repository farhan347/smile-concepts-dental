"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface WalkthroughStop {
  id: string;
  step: string;
  label: string;
  title: string;
  subtitle: string;
  src: string;
  alt: string;
}

/* Exact order requested: 1, 3, 2, 4, 5, 6 */
const STOPS: WalkthroughStop[] = [
  {
    id: "entrance",
    step: "01",
    label: "Entrance",
    title: "Welcome to Smile Concepts",
    subtitle: "Step inside our Lokhandwala studio — calm from the very first door.",
    src: "/images/clinic/entrance.jpg",
    alt: "Smile Concepts Dental Clinic entrance on 2nd Floor, 201",
  },
  {
    id: "reception",
    step: "02",
    label: "Reception",
    title: "A warm, unhurried hello",
    subtitle: "Thoughtful hospitality, vertical greenery, and zero clinical rush.",
    src: "/images/clinic/reception.jpg",
    alt: "Bright reception desk with vertical greenery at Smile Concepts",
  },
  {
    id: "sitting-area",
    step: "03",
    label: "Lounge",
    title: "A lounge, not a waiting room",
    subtitle: "Soft teal seating, daylight, and room to unwind before your visit.",
    src: "/images/clinic/sitting-area.jpg",
    alt: "Calm sitting lounge with teal sofas and botanical wallpaper",
  },
  {
    id: "central-clinic",
    step: "04",
    label: "Central Clinic",
    title: "Sunlit multi-specialty bays",
    subtitle: "Spacious, bright operatories built for clarity, comfort, and precision.",
    src: "/images/clinic/central-clinic.jpg",
    alt: "Sunlit central dental clinic bays with warm wood floors",
  },
  {
    id: "derma-chair",
    step: "05",
    label: "Aesthetics",
    title: "Comfort-first aesthetic suites",
    subtitle: "Private care rooms crafted for relaxed cosmetic and skin treatments.",
    src: "/images/clinic/derma-chair.jpg",
    alt: "Private electric derma chair suite with botanical wall",
  },
  {
    id: "implant-room",
    step: "06",
    label: "Implant Suite",
    title: "Precision built for lasting smiles",
    subtitle: "Our calm surgical and cosmetic suite with daylight balcony views.",
    src: "/images/clinic/implant-room.jpg",
    alt: "Implant and cosmetic dental suite with natural window light",
  },
];

function WalkthroughLayer({
  stop,
  index,
  total,
  progress,
  reducedMotion,
}: {
  stop: WalkthroughStop;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const seg = 1 / total;
  const start = index * seg;
  const end = (index + 1) * seg;
  const fade = seg * 0.28;

  const isFirst = index === 0;
  const isLast = index === total - 1;

  const opacityInput = isFirst
    ? [0, end - fade, end + fade * 0.5]
    : isLast
      ? [start - fade * 0.5, start + fade, 1]
      : [start - fade * 0.5, start + fade, end - fade, end + fade * 0.5];

  const opacityOutput = isFirst
    ? [1, 1, 0]
    : isLast
      ? [0, 1, 1]
      : [0, 1, 1, 0];

  const opacity = useTransform(progress, opacityInput, opacityOutput);

  const scale = useTransform(
    progress,
    [Math.max(0, start - fade), Math.min(1, end + fade)],
    reducedMotion ? [1, 1] : [1.0, 1.09]
  );

  const textY = useTransform(
    progress,
    [Math.max(0, start - fade * 0.4), start + fade * 0.8, end - fade * 0.6],
    reducedMotion ? [0, 0, 0] : [18, 0, -8]
  );

  return (
    <motion.div
      style={{ opacity, zIndex: index + 1 }}
      className="absolute inset-0 pointer-events-none"
    >
      <motion.div
        style={{ scale }}
        className="relative h-full w-full will-change-transform"
      >
        <Image
          src={stop.src}
          alt={stop.alt}
          fill
          priority={index === 0}
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-ink/10"
      />

      <div className="absolute inset-x-0 bottom-20 sm:bottom-24 px-6 sm:px-10">
        <motion.div style={{ y: textY }} className="max-w-2xl">
          <p className="inline-flex items-center rounded-[8px] border border-white/20 bg-ink/45 backdrop-blur-xs px-3 py-1 text-xs font-medium text-white/95 tabular-nums">
            {stop.step} / 0{total} · {stop.label}
          </p>
          <h2 className="mt-3 font-serif text-2xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.02em] text-white leading-[1.08]">
            {stop.title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-white/85 max-w-lg leading-relaxed">
            {stop.subtitle}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function ClinicWalkthrough() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion() ?? false;
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const barScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      STOPS.length - 1,
      Math.max(0, Math.floor(latest * STOPS.length))
    );
    setActiveIndex(idx);
  });

  const jumpToStop = (idx: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetProgress = (idx + 0.35) / STOPS.length;
    window.scrollTo({
      top: docTop + scrollable * targetProgress,
      behavior: "smooth",
    });
  };

  return (
    <section
      aria-label="Scroll-driven clinic walkthrough"
      className="bg-background border-b border-border py-20 lg:py-24"
    >
      {/* Calm section header giving clean separation from the stats band */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-primary-dark">
            Tour our clinic
          </p>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-ink">
            Walk through Smile Concepts
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Scroll gently to step through each room from the entrance to our
            implant suite.
          </p>
        </div>
        <a
          href="#lead-specialists"
          className="inline-flex items-center self-start md:self-auto rounded-[10px] border border-border bg-white px-3.5 py-2 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:bg-secondary hover:text-ink shrink-0"
        >
          Skip tour ↓
        </a>
      </div>

      {/* Framed scroll stage — constrained cleanly to max-w-6xl */}
      <div
        ref={containerRef}
        className="relative mx-auto max-w-6xl px-5 sm:px-8 h-[380vh]"
      >
        <div className="sticky top-24 h-[min(74vh,640px)] w-full overflow-hidden rounded-[20px] border border-border bg-ink shadow-[0_12px_40px_rgba(15,36,35,0.08)]">
          {STOPS.map((stop, i) => (
            <WalkthroughLayer
              key={stop.id}
              stop={stop}
              index={i}
              total={STOPS.length}
              progress={scrollYProgress}
              reducedMotion={reducedMotion}
            />
          ))}

          {/* Bottom HUD */}
          <div className="absolute inset-x-0 bottom-0 z-20 px-5 sm:px-8 pb-5 pt-4">
            <div className="space-y-3">
              <div className="relative h-0.5 w-full overflow-hidden rounded-full bg-white/25">
                <motion.div
                  style={{ scaleX: barScaleX, transformOrigin: "left" }}
                  className="h-full w-full bg-accent"
                />
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {STOPS.map((stop, i) => {
                    const active = i === activeIndex;
                    return (
                      <button
                        key={stop.id}
                        type="button"
                        onClick={() => jumpToStop(i)}
                        className={cn(
                          "rounded-[8px] px-2.5 sm:px-3 py-1 text-[11px] font-medium transition-colors duration-150 whitespace-nowrap tabular-nums",
                          active
                            ? "bg-white text-ink"
                            : "bg-white/12 text-white/80 hover:bg-white/20 hover:text-white"
                        )}
                      >
                        <span className="hidden sm:inline">{stop.step} · </span>
                        {stop.label}
                      </button>
                    );
                  })}
                </div>

                <motion.span
                  style={{ opacity: cueOpacity }}
                  className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium text-white/85 shrink-0"
                >
                  Scroll to walk in
                  <ArrowDown className="h-3.5 w-3.5 text-accent" />
                </motion.span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
