import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "About & Doctors",
  description:
    "Meet Dr. Nitesh Motwani and Dr. Nikita Motwani, founders of Smile Concepts Dental Clinic in Lokhandwala Complex, Andheri West, Mumbai.",
};

export default function AboutPage() {
  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-gradient-to-b from-soft-cream to-background border-b border-border">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Our Story · Since {CLINIC_INFO.founded}
              </p>
              <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-ink">
                Built on warmth, craft, and clinical precision.
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                Founded in {CLINIC_INFO.founded} in {CLINIC_INFO.neighborhood},
                Smile Concepts brings specialist-led surgical, restorative, and
                cosmetic dentistry into a calm boutique setting designed to feel
                nothing like a conventional clinic.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] border border-border bg-white shadow-sm">
                <Image
                  src="/images/clinic-suite.jpg"
                  alt="Smile Concepts boutique studio interior"
                  width={1200}
                  height={800}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Founders profiles */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20 space-y-12">
        <Reveal className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Founders &amp; Lead Dentists
          </p>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-ink">
            Care led personally by our founding doctors.
          </h2>
        </Reveal>

        <div className="space-y-8">
          {CLINIC_INFO.founders.map((doc, i) => (
            <Reveal key={doc.name} delay={i * 0.08}>
              <article className="grid gap-8 lg:grid-cols-12 rounded-[2rem] border border-border bg-card p-6 sm:p-10 items-center">
                <div
                  className={`lg:col-span-4 overflow-hidden rounded-2xl bg-soft-teal ${
                    i % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={doc.image}
                    alt={doc.name}
                    width={600}
                    height={800}
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
                <div className="lg:col-span-8 space-y-5">
                  <div className="space-y-2">
                    <span className="inline-flex rounded-full bg-soft-lime px-3.5 py-1 text-xs font-medium text-ink">
                      {doc.role}
                    </span>
                    <h3 className="text-3xl font-medium text-ink">
                      {doc.name}
                    </h3>
                    <p className="text-sm font-medium text-primary-dark">
                      {doc.credentials}
                    </p>
                  </div>
                  <p className="text-base leading-relaxed text-muted-foreground max-w-2xl">
                    {doc.bio}
                  </p>
                  <ul className="space-y-2.5 pt-2">
                    {doc.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-ink/90"
                      >
                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Philosophy pillars */}
      <section className="bg-secondary/70 border-y border-border">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20">
          <Reveal className="space-y-2 max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Our Philosophy
            </p>
            <h2 className="text-3xl font-medium tracking-tight text-ink">
              Three principles behind every appointment.
            </h2>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Listen First",
                body: "Every smile plan starts with an unhurried conversation about comfort, goals, and realistic timelines.",
                tint: "bg-soft-teal",
              },
              {
                title: "Preserve What's Natural",
                body: "We favor minimally invasive techniques and natural-looking aesthetics over overly aggressive dentistry.",
                tint: "bg-soft-lime",
              },
              {
                title: "Calm & Transparent",
                body: "Modern pain-control, Swiss GBT hygiene, and honest guidance so you feel confident at every visit.",
                tint: "bg-soft-cream",
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className={`rounded-3xl border border-border ${pillar.tint} p-7`}
              >
                <h3 className="font-serif text-xl font-medium text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
            >
              Explore Our Treatments
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
