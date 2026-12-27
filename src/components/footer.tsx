import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { SmileConceptsLogo } from "@/components/logo";
import { CLINIC_INFO } from "@/data/clinic";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Treatments & Services" },
  { href: "/about", label: "About Our Doctors" },
  { href: "/smile-gallery", label: "Smile Gallery" },
  { href: "/contact", label: "Contact & Location" },
];

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground mt-auto">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-5">
            <SmileConceptsLogo invert />
            <p className="text-sm leading-relaxed text-white/75 max-w-sm">
              {CLINIC_INFO.tagline}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-white/80">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Est. {CLINIC_INFO.founded} · {CLINIC_INFO.neighborhood}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-serif text-base font-medium text-white">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-serif text-base font-medium text-white">
              Visit Us
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <span>{CLINIC_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-accent shrink-0" />
                <span>{CLINIC_INFO.phones.join(" / ")}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-accent shrink-0" />
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {CLINIC_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/55">
          <p>
            © 2026 {CLINIC_INFO.fullName}. All rights
            reserved.
          </p>
          <p>Placeholder ratings, reviews &amp; timings shown for preview.</p>
        </div>
      </div>
    </footer>
  );
}
