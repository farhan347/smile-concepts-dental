"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MapPin, Mail, MessageSquareText, X } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Vastu+Precinct+Lokhandwala+Complex+Road+Andheri+West+Mumbai+400053";

export function FloatingContact() {
  const [open, setOpen] = useState(false);

  const actions = [
    {
      label: "Call Clinic",
      href: `tel:${CLINIC_INFO.phones[0].replace(/\s+/g, "")}`,
      icon: Phone,
      external: false,
    },
    {
      label: "Directions",
      href: MAPS_URL,
      icon: MapPin,
      external: true,
    },
    {
      label: "Email Us",
      href: `mailto:${CLINIC_INFO.email}`,
      icon: Mail,
      external: false,
    },
  ];

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="flex flex-col items-end gap-2"
          >
            {actions.map((action) => {
              const Icon = action.icon;
              return (
                <a
                  key={action.label}
                  href={action.href}
                  target={action.external ? "_blank" : undefined}
                  rel={action.external ? "noopener noreferrer" : undefined}
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-2.5 rounded-[10px] border border-border bg-white px-4 py-2.5 text-sm font-medium text-ink shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-colors duration-150 hover:bg-secondary hover:border-ink/20"
                >
                  <span>{action.label}</span>
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-secondary text-ink">
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </span>
                </a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Close quick contact menu" : "Open quick contact menu"}
        className="inline-flex items-center gap-2 rounded-[10px] bg-ink px-4 py-2.5 text-sm font-medium text-white shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-[background-color,transform] duration-150 hover:bg-primary-dark active:scale-[0.98]"
      >
        {open ? (
          <>
            <X className="h-4 w-4 text-accent" />
            <span>Close</span>
          </>
        ) : (
          <>
            <MessageSquareText className="h-4 w-4 text-accent" />
            <span>Reach Us</span>
          </>
        )}
      </button>
    </div>
  );
}
