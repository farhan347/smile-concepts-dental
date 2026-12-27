"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { animate, useMotionValue } from "motion/react";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

const GLIDE_MS = 200;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const STEP = 0.05;
const SLOP = 4;
const TAG_FADE_START = 0.35;
const TAG_FADE_END = 0.2;

const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
const tagOpacity = (visible: number) =>
  clamp((visible - TAG_FADE_END) / (TAG_FADE_START - TAG_FADE_END));
const percent = (v: number) => Math.round(v * 100);
const valueText = (v: number) =>
  `${percent(v)}% before, ${100 - percent(v)}% after`;

type Drag = {
  id: number;
  startX: number;
  offset: number;
  rect: DOMRect;
  active: boolean;
};

export function CompareSlider({
  before,
  after,
  initial = 0.5,
  label = "Comparison position",
  className,
}: {
  before: ReactNode;
  after: ReactNode;
  initial?: number;
  label?: string;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const pos = useMotionValue(initial);
  const target = useRef(initial);
  const glideEnd = useRef(0);
  const drag = useRef<Drag | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const afterRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const beforeTagRef = useRef<HTMLSpanElement>(null);
  const afterTagRef = useRef<HTMLSpanElement>(null);

  useEffect(
    () =>
      pos.on("change", (v) => {
        afterRef.current?.style.setProperty(
          "clip-path",
          `inset(0 0 0 ${v * 100}%)`,
        );
        dividerRef.current?.style.setProperty(
          "transform",
          `translateX(${v * 100}%)`,
        );
        beforeTagRef.current?.style.setProperty("opacity", `${tagOpacity(v)}`);
        afterTagRef.current?.style.setProperty(
          "opacity",
          `${tagOpacity(1 - v)}`,
        );
        handleRef.current?.setAttribute("aria-valuenow", `${percent(v)}`);
        handleRef.current?.setAttribute("aria-valuetext", valueText(v));
      }),
    [pos],
  );

  const moveTo = (next: number, glide: boolean) => {
    target.current = next;
    if (reduceMotion) return pos.jump(next);
    const now = performance.now();
    if (glide) {
      glideEnd.current = now + GLIDE_MS;
      animate(pos, next, { duration: GLIDE_MS / 1000, ease: EASE_OUT });
      return;
    }
    const remaining = glideEnd.current - now;
    if (remaining > 16) {
      animate(pos, next, { duration: remaining / 1000, ease: EASE_OUT });
    } else {
      pos.jump(next);
    }
  };

  const at = (clientX: number, d: Drag) =>
    clamp((clientX - d.offset - d.rect.left) / d.rect.width);

  const start = (d: Drag) => {
    d.active = true;
    rootRef.current?.setAttribute("data-dragging", "");
  };

  const end = () => {
    drag.current = null;
    rootRef.current?.removeAttribute("data-dragging");
  };

  const tag =
    "pointer-events-none absolute top-3.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider shadow-sm backdrop-blur-xs";

  return (
    <div
      ref={rootRef}
      className={cn(
        "group relative h-[260px] w-full cursor-ew-resize touch-pan-y overflow-hidden rounded-t-3xl bg-muted select-none",
        className,
      )}
      onPointerDown={(e) => {
        if (e.button !== 0 || drag.current) return;
        e.preventDefault();
        const rect = e.currentTarget.getBoundingClientRect();
        const onHandle = !!handleRef.current?.contains(e.target as Node);
        const d: Drag = {
          id: e.pointerId,
          startX: e.clientX,
          offset: onHandle
            ? e.clientX - (rect.left + pos.get() * rect.width)
            : 0,
          rect,
          active: false,
        };
        drag.current = d;
        e.currentTarget.setPointerCapture(e.pointerId);
        handleRef.current?.focus({ preventScroll: true });
        if (onHandle) {
          start(d);
        } else if (e.pointerType !== "touch") {
          start(d);
          moveTo(at(e.clientX, d), true);
        }
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d || e.pointerId !== d.id) return;
        if (!d.active) {
          if (Math.abs(e.clientX - d.startX) < SLOP) return;
          start(d);
          moveTo(at(e.clientX, d), true);
          return;
        }
        moveTo(at(e.clientX, d), false);
      }}
      onPointerUp={(e) => {
        const d = drag.current;
        if (!d || e.pointerId !== d.id) return;
        if (!d.active) moveTo(at(e.clientX, d), true);
        end();
      }}
      onPointerCancel={(e) => {
        if (drag.current?.id === e.pointerId) end();
      }}
    >
      <div aria-hidden className="absolute inset-0">
        {before}
      </div>
      <div
        ref={afterRef}
        aria-hidden
        className="absolute inset-0"
        style={{ clipPath: `inset(0 0 0 ${initial * 100}%)` }}
      >
        {after}
      </div>

      <span
        ref={beforeTagRef}
        aria-hidden
        className={cn(tag, "left-3.5 text-muted-foreground border border-border")}
        style={{ opacity: tagOpacity(initial) }}
      >
        Before
      </span>
      <span
        ref={afterTagRef}
        aria-hidden
        className={cn(tag, "right-3.5 bg-primary text-white")}
        style={{ opacity: tagOpacity(1 - initial) }}
      >
        After
      </span>

      <div
        ref={dividerRef}
        className="pointer-events-none absolute inset-0"
        style={{ transform: `translateX(${initial * 100}%)` }}
      >
        <div className="absolute inset-y-0 left-0 w-0.5 -translate-x-1/2 bg-ink/80" />
        <div
          ref={handleRef}
          role="slider"
          tabIndex={0}
          aria-label={label}
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent(initial)}
          aria-valuetext={valueText(initial)}
          className="pointer-events-auto absolute top-1/2 left-0 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink border border-border shadow-md outline-hidden transition-[scale] duration-150 ease-out group-data-[dragging]:scale-[0.95] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
          onKeyDown={(e) => {
            const next = {
              ArrowLeft: target.current - STEP,
              ArrowDown: target.current - STEP,
              ArrowRight: target.current + STEP,
              ArrowUp: target.current + STEP,
              Home: 0,
              End: 1,
            }[e.key];
            if (next === undefined) return;
            e.preventDefault();
            moveTo(clamp(next), true);
          }}
        >
          <svg
            viewBox="0 0 16 16"
            className="size-4 text-primary-dark"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M6 5 3 8l3 3M10 5l3 3-3 3" />
          </svg>
        </div>
      </div>
    </div>
  );
}
