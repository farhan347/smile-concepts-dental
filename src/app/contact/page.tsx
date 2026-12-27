import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, Plane } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Contact & Location",
  description:
    "Visit Smile Concepts Dental Clinic in Lokhandwala Complex, Andheri West, Mumbai. View address, contact numbers, and clinic hours.",
};

export default function ContactPage() {
  return (
    <div className="pb-24">
      <section className="bg-background border-b border-border">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 lg:py-20">
          <Reveal className="max-w-3xl space-y-4">
            <p className="text-xs font-medium text-primary-dark">
              Contact &amp; location
            </p>
            <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.025em] text-ink">
              Find us in Lokhandwala, Andheri West
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              Reach our clinic directly by phone or email, or stop by our
              studio opposite the Mercedes Showroom on Lokhandwala Complex Road.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Address */}
          <Reveal className="rounded-3xl border border-border bg-soft-teal p-7 space-y-4 lg:col-span-2">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-primary-dark shadow-xs">
              <MapPin className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-2xl font-medium text-ink">
              Clinic Address
            </h2>
            <p className="text-base leading-relaxed text-ink/85 max-w-xl">
              {CLINIC_INFO.address}
            </p>
            <p className="text-sm text-muted-foreground">
              Landmark: Opposite Mercedes Showroom, Shastri Nagar, Andheri West.
            </p>
          </Reveal>

          {/* Hours */}
          <Reveal
            delay={0.05}
            className="rounded-3xl border border-border bg-soft-lime p-7 space-y-4"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-primary-dark shadow-xs">
              <Clock className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-2xl font-medium text-ink">
              Clinic Hours
            </h2>
            <ul className="space-y-2.5 text-sm">
              {CLINIC_INFO.hours.map((row) => (
                <li
                  key={row.days}
                  className="flex items-center justify-between gap-3 border-b border-ink/10 pb-2 last:border-0 last:pb-0"
                >
                  <span className="font-medium text-ink">{row.days}</span>
                  <span className="text-muted-foreground text-right">
                    {row.time}
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground">
              *{CLINIC_INFO.hoursNote}
            </p>
          </Reveal>

          {/* Phone */}
          <Reveal
            delay={0.08}
            className="rounded-3xl border border-border bg-card p-7 space-y-3"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-soft-cream text-primary-dark">
              <Phone className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-xl font-medium text-ink">Phone</h2>
            <div className="space-y-1 text-base text-ink/90">
              {CLINIC_INFO.phones.map((num) => (
                <p key={num}>
                  <a
                    href={`tel:${num.replace(/\s+/g, "")}`}
                    className="hover:text-primary transition-colors"
                  >
                    {num}
                  </a>
                </p>
              ))}
            </div>
          </Reveal>

          {/* Email */}
          <Reveal
            delay={0.1}
            className="rounded-3xl border border-border bg-card p-7 space-y-3"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-soft-cream text-primary-dark">
              <Mail className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-xl font-medium text-ink">Email</h2>
            <p className="text-sm sm:text-base break-all">
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="text-primary-dark hover:underline"
              >
                {CLINIC_INFO.email}
              </a>
            </p>
          </Reveal>

          {/* Dental tourism */}
          <Reveal
            delay={0.12}
            className="rounded-3xl border border-border bg-soft-cream p-7 space-y-3"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-primary-dark">
              <Plane className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-xl font-medium text-ink">
              Visiting from Abroad?
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              We coordinate condensed multi-specialty itineraries for
              international patients traveling to Mumbai for dental care.
            </p>
          </Reveal>
        </div>

        {/* Live Google Map Embed */}
        <Reveal delay={0.15} className="mt-10 space-y-3">
          <div className="overflow-hidden rounded-[2rem] border border-border bg-white shadow-sm">
            <iframe
              title="Smile Concepts Dental Clinic Location Map"
              src="https://www.google.com/maps?q=Vastu+Precinct,+Lokhandwala+Complex+Road,+Andheri+West,+Mumbai+400053&output=embed"
              width="100%"
              height="380"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full border-0"
            />
          </div>
          <div className="flex items-center justify-between flex-wrap gap-2 px-1">
            <p className="text-xs text-muted-foreground">
              Opposite Mercedes Showroom · Shastri Nagar, Andheri West, Mumbai
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Vastu+Precinct+Lokhandwala+Complex+Road+Andheri+West+Mumbai+400053"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-primary-dark hover:underline"
            >
              Open in Google Maps →
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
