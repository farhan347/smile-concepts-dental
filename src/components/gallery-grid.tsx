"use client";

import { useState } from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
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
      {/* Filter pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors border",
              selected === cat
                ? "bg-ink text-white border-ink"
                : "bg-white text-muted-foreground border-border hover:border-primary/40 hover:text-ink"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-md"
          >
            {"image" in item && item.image ? (
              <div className="overflow-hidden border-b border-border">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={900}
                  height={600}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            ) : (
              <div
                className={`grid grid-cols-2 border-b border-border ${item.tint}`}
              >
                <div className="flex flex-col justify-between p-4 aspect-[4/3] border-r border-ink/10 bg-white/45">
                  <span className="inline-flex w-fit rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground border border-border">
                    Before
                  </span>
                  <p className="text-xs leading-snug text-muted-foreground">
                    {"beforeLabel" in item ? item.beforeLabel : ""}
                  </p>
                </div>
                <div className="flex flex-col justify-between p-4 aspect-[4/3]">
                  <span className="inline-flex w-fit items-center gap-1 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    <Sparkles className="h-2.5 w-2.5" />
                    After
                  </span>
                  <p className="text-xs leading-snug text-ink/85 font-medium">
                    {"afterLabel" in item ? item.afterLabel : ""}
                  </p>
                </div>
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
