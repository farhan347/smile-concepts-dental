"use client";

import { useState } from "react";
import Image from "next/image";
import { Sparkles, MoveHorizontal } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { CompareSlider } from "@/components/ui/xevrion-compare-slider";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "All",
  "Cosmetic",
  "Implants",
  "Orthodontics",
  "Restorative",
  "Studio",
] as const;

export function GalleryGrid() {
  const [selected, setSelected] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    selected === "All"
      ? CLINIC_INFO.galleryCases
      : CLINIC_INFO.galleryCases.filter((item) => item.category === selected);

  return (
    <div className="space-y-10">
      {/* Filter pills + hint */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={cn(
                "rounded-[10px] px-3.5 py-2 text-sm font-medium transition-colors duration-150 border",
                selected === cat
                  ? "bg-ink text-white border-ink"
                  : "bg-white text-muted-foreground border-border hover:border-ink/25 hover:text-ink"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground shrink-0">
          <MoveHorizontal className="h-3.5 w-3.5 text-primary" />
          Drag any divider to compare Before &amp; After
        </p>
      </div>

      {/* Cards grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-150 hover:border-ink/20"
          >
            {"image" in item && item.image ? (
              <div className="relative h-[260px] w-full overflow-hidden border-b border-border">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="border-b border-border">
                <CompareSlider
                  label={`Compare before and after for ${item.title}`}
                  initial={0.5}
                  before={
                    <div className="flex h-full w-full flex-col items-start justify-end bg-gradient-to-br from-slate-200 via-slate-100 to-stone-200 p-6">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Before treatment
                      </span>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-700 max-w-[85%]">
                        {"beforeLabel" in item ? item.beforeLabel : ""}
                      </p>
                    </div>
                  }
                  after={
                    <div
                      className={cn(
                        "flex h-full w-full flex-col items-end justify-end p-6 text-right bg-gradient-to-br from-soft-teal via-white to-soft-lime"
                      )}
                    >
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-primary-dark">
                        <Sparkles className="h-3 w-3 text-accent-dark" />
                        After Smile Concepts
                      </span>
                      <p className="mt-1.5 text-xs sm:text-sm font-medium leading-relaxed text-ink max-w-[85%]">
                        {"afterLabel" in item ? item.afterLabel : ""}
                      </p>
                    </div>
                  }
                />
              </div>
            )}

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-primary-dark">
                  <span>{item.category}</span>
                  <span className="rounded-full bg-secondary px-2.5 py-0.5 text-muted-foreground">
                    {item.duration}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-xl font-medium text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
