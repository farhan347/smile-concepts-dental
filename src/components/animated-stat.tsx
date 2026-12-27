"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedStatProps {
  value: string;
  className?: string;
}

function parseStat(raw: string) {
  const match = raw.match(/^([\d,]+(?:\.\d+)?)(.*)$/);
  if (!match) return null;

  const numStr = match[1];
  const suffix = match[2];
  const target = Number(numStr.replace(/,/g, ""));
  if (Number.isNaN(target)) return null;

  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  const useGrouping = numStr.includes(",");

  return { target, suffix, decimals, useGrouping };
}

function formatNumber(val: number, decimals: number, useGrouping: boolean) {
  return val.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping,
  });
}

export function AnimatedStat({ value, className }: AnimatedStatProps) {
  const parsed = parseStat(value);
  const ref = useRef<HTMLParagraphElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!parsed || !ref.current) return;

    let frame = 0;
    let played = false;

    const start = () => {
      if (played) return;
      played = true;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setDisplay(value);
        return;
      }

      const duration = 1200;
      let began: number | undefined;

      const tick = (now: number) => {
        began ??= now;
        const progress = Math.min((now - began) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = parsed.target * eased;
        const nextNum =
          parsed.decimals > 0
            ? Number(current.toFixed(parsed.decimals))
            : Math.round(current);

        setDisplay(
          `${formatNumber(nextNum, parsed.decimals, parsed.useGrouping)}${parsed.suffix}`
        );

        if (progress < 1) {
          frame = requestAnimationFrame(tick);
        } else {
          setDisplay(value);
        }
      };

      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          start();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(ref.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, parsed?.target, parsed?.decimals, parsed?.useGrouping, parsed?.suffix]);

  return (
    <p ref={ref} className={className}>
      {display}
    </p>
  );
}
