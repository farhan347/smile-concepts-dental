"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Clock, Sparkles, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface TreatmentCardProps {
  name: string;
  detail: string;
  visits: string;
  idealFor: string;
  comfort: string;
  tint: string;
}

export function ExpandableServiceCard({
  name,
  detail,
  visits,
  idealFor,
  comfort,
  tint,
}: TreatmentCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={cn(
        "h-full rounded-2xl border transition-all",
        expanded
          ? "bg-white border-primary/40 shadow-sm"
          : `${tint}/55 border-border hover:bg-white hover:border-primary/30`
      )}
    >
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="flex w-full items-start justify-between gap-4 p-6 text-left"
      >
        <div>
          <h3 className="font-serif text-lg font-medium text-ink">{name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {detail}
          </p>
        </div>
        <span
          className={cn(
            "mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-primary-dark border border-border transition-transform duration-200",
            expanded && "rotate-180 bg-soft-teal"
          )}
        >
          <ChevronDown className="h-4 w-4" />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="mx-6 mb-6 pt-4 border-t border-border grid gap-2.5 text-xs">
              <div className="flex items-center gap-2 text-ink/85">
                <Clock className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>
                  <strong>Visits:</strong> {visits}
                </span>
              </div>
              <div className="flex items-center gap-2 text-ink/85">
                <Sparkles className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>
                  <strong>Ideal for:</strong> {idealFor}
                </span>
              </div>
              <div className="flex items-center gap-2 text-ink/85">
                <ShieldCheck className="h-3.5 w-3.5 text-accent-dark shrink-0" />
                <span>
                  <strong>Comfort:</strong> {comfort}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
