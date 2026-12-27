import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { Reveal } from "@/components/reveal";
import { ServiceIcon } from "@/components/service-icon";

export const metadata: Metadata = {
  title: "Treatments & Services",
  description:
    "Explore 30+ specialized dental treatments at Smile Concepts Dental Clinic in Mumbai: porcelain veneers, dental implants, Invisalign, GBT cleaning, and more.",
};

export default function ServicesPage() {
  return (
    <div className="pb-24">
      {/* Page header */}
      <section className="bg-gradient-to-b from-soft-teal/70 to-background border-b border-border">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 lg:py-20">
          <Reveal className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Treatments &amp; Services
            </p>
            <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-ink">
              Comprehensive dental care, tailored to you.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              From routine Swiss GBT hygiene to full-arch implant
              rehabilitation and natural smile makeovers, every treatment plan
              is specialist-led and unhurried.
            </p>

            {/* Quick jump pills */}
            <div className="flex flex-wrap gap-2 pt-3">
              {CLINIC_INFO.serviceCategories.map((cat) => (
                <a
                  key={cat.slug}
                  href={`#${cat.slug}`}
                  className="rounded-full border border-border bg-white px-4 py-1.5 text-xs font-medium text-ink transition-colors hover:border-primary hover:text-primary-dark"
                >
                  {cat.title}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Detailed category sections */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8 divide-y divide-border">
        {CLINIC_INFO.serviceCategories.map((cat) => (
          <section
            key={cat.slug}
            id={cat.slug}
            className="scroll-mt-24 py-16 lg:py-20"
          >
            <div className="grid gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-4 space-y-4">
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-border ${cat.tint} text-primary-dark`}
                >
                  <ServiceIcon name={cat.icon} className="h-5 w-5" />
                </div>
                <h2 className="text-3xl font-medium tracking-tight text-ink">
                  {cat.title}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                  {cat.short}
                </p>
              </Reveal>

              <div className="lg:col-span-8 grid gap-4 sm:grid-cols-2">
                {cat.treatments.map((t, idx) => (
                  <Reveal key={t.name} delay={idx * 0.04}>
                    <div
                      className={`h-full rounded-2xl border border-border ${cat.tint}/55 p-6 transition-colors hover:bg-white hover:border-primary/30`}
                    >
                      <h3 className="font-serif text-lg font-medium text-ink">
                        {t.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {t.detail}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Bottom link */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-4">
        <div className="rounded-3xl border border-border bg-soft-cream p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="font-serif text-2xl font-medium text-ink">
              Want to see transformations?
            </h2>
            <p className="text-sm text-muted-foreground">
              Explore sample case categories in our Smile Gallery or reach out
              to our clinic team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/smile-gallery"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
            >
              Smile Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-3 text-sm font-medium text-ink hover:bg-secondary transition-colors"
            >
              Contact Clinic
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
