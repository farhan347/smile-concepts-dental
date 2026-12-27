import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Star,
} from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { Reveal } from "@/components/reveal";
import { ServiceIcon } from "@/components/service-icon";
import { FaqAccordion } from "@/components/faq-accordion";
import { AnimatedStat } from "@/components/animated-stat";
import { HeroCarousel } from "@/components/hero-carousel";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-soft-teal/70 via-background to-background">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-14 pb-20 lg:pt-20 lg:pb-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-4 py-1.5 text-xs font-medium text-primary-dark shadow-xs">
                <span className="h-2 w-2 rounded-full bg-accent" />
                Est. {CLINIC_INFO.founded} · {CLINIC_INFO.neighborhood}
              </div>

              <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.6rem]">
                Dentistry that feels{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 text-primary-dark">calm</span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-0 right-0 h-3 rounded-full bg-accent/45 -z-0"
                  />
                </span>
                , personal, and effortless.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground max-w-xl">
                {CLINIC_INFO.tagline} From single-day smile makeovers to gentle
                preventive care, every visit at Smile Concepts is built around
                your comfort.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-primary-dark hover:-translate-y-0.5"
                >
                  Explore Treatments
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-secondary"
                >
                  Meet the Doctors
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  30+ Specialist Treatments
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  Pain-Free GBT Hygiene
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6 relative">
              <HeroCarousel />

              {/* Floating Culture Amp–style trust badge */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-5 flex items-center gap-3.5 rounded-2xl border border-border bg-white/95 backdrop-blur-sm px-5 py-3.5 shadow-md">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-soft-lime text-ink">
                  <Star className="h-5 w-5 fill-accent text-accent-dark" />
                </div>
                <div>
                  <p className="font-serif text-lg font-semibold leading-none text-ink">
                    {CLINIC_INFO.rating.score} / 5.0
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {CLINIC_INFO.rating.count} {CLINIC_INFO.rating.source}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Press & Media Recognitions */}
      <section className="border-y border-border bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12 lg:py-14">
          <div className="text-center space-y-2 mb-9">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              In The Spotlight
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-ink">
              Press &amp; Media Recognitions
            </h2>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              Over the years, Dr. Nitesh Motwani and Dr. Nikita Motwani have
              been featured in leading publications.
            </p>
          </div>

          <div
            className="marquee-wrapper relative overflow-hidden py-2"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
              maskImage:
                "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            }}
          >
            <div className="animate-marquee-rtl flex w-max">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1}
                  className="flex shrink-0 items-center gap-14 sm:gap-20 pr-14 sm:pr-20"
                >
                  {CLINIC_INFO.pressLogos.map((logo) => (
                    <div
                      key={`${dup}-${logo.name}`}
                      className="flex shrink-0 items-center justify-center opacity-90 transition-all duration-200 hover:opacity-100 hover:scale-105"
                      title={logo.name}
                    >
                      <Image
                        src={logo.src}
                        alt={dup === 0 ? logo.name : ""}
                        width={logo.width}
                        height={logo.height}
                        className={`${logo.heightClass} w-auto object-contain mix-blend-multiply`}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Bento Grid */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20 lg:py-24">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Multi-Specialty Care
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-ink">
              Thoughtful treatments under one calm roof.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-dark hover:text-primary transition-colors shrink-0"
          >
            View all treatments
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CLINIC_INFO.serviceCategories.map((cat, i) => (
            <Reveal
              key={cat.slug}
              delay={i * 0.05}
              className={i === 0 ? "lg:col-span-2" : ""}
            >
              <Link
                href={`/services#${cat.slug}`}
                className={`group flex h-full flex-col justify-between rounded-3xl border border-border ${cat.tint} p-7 sm:p-8 transition-all hover:-translate-y-1 hover:shadow-md hover:border-primary/30`}
              >
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-primary-dark shadow-xs">
                    <ServiceIcon name={cat.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-2xl font-medium text-ink">
                    {cat.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-muted-foreground max-w-lg">
                    {cat.short}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between pt-4 border-t border-ink/10">
                  <span className="text-xs font-medium text-ink/70">
                    {cat.treatments.length} specialized procedures
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-primary-dark group-hover:translate-x-0.5 transition-transform">
                    Explore
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Fixed-Background Parallax Stats Band */}
      <section
        className="relative overflow-hidden border-y border-border bg-scroll md:bg-fixed bg-cover bg-center"
        style={{ backgroundImage: "url('/images/clinic-suite.jpg')" }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-ink/40"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 py-20 lg:py-24">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 rounded-[2rem] border border-white/40 bg-white/88 backdrop-blur-md p-6 sm:p-8 shadow-xl">
            {CLINIC_INFO.stats.map((stat, i) => (
              <Reveal
                key={stat.label}
                delay={i * 0.05}
                className="flex flex-col items-center justify-center text-center px-4 py-4 sm:border-r sm:last:border-r-0 lg:border-r lg:last:border-r-0 border-ink/10 sm:[&:nth-child(2)]:border-r-0 lg:[&:nth-child(2)]:border-r"
              >
                <AnimatedStat
                  value={stat.value}
                  className="font-serif text-4xl sm:text-5xl font-medium text-primary-dark tabular-nums"
                />
                <p className="mt-2 text-sm font-medium text-ink/80">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Suite Editorial Feature */}
      <section className="bg-secondary/70 border-b border-border">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] border border-border bg-white shadow-sm">
                <Image
                  src="/images/clinic-suite.jpg"
                  alt="Calm sunlit boutique dental suite at Smile Concepts"
                  width={1200}
                  height={800}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                The Boutique Studio
              </p>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-ink">
                Designed to feel reassuring from the moment you step in.
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                We replaced the cold rush of conventional dental offices with
                daylight-filled suites, clear conversations, and Swiss
                sterilization standards — so every visit feels unhurried.
              </p>
              <ul className="space-y-3 text-sm sm:text-base text-ink/90">
                {[
                  "Digital smile previews before cosmetic treatment begins",
                  "Warm-water GBT cleaning safe for sensitive teeth & veneers",
                  "Coordinated timelines for busy professionals & global visitors",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-accent-dark shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/smile-gallery"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white px-5 py-2.5 text-sm font-medium text-primary-dark hover:bg-soft-teal transition-colors"
                >
                  Browse Smile Gallery
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Meet the Founders Preview */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20 lg:py-24">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Lead Specialists
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-ink">
              Led by specialists who listen first.
            </h2>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-dark hover:text-primary transition-colors shrink-0"
          >
            Our full story
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {CLINIC_INFO.founders.map((doc, i) => (
            <Reveal key={doc.name} delay={i * 0.08}>
              <div className="flex flex-col sm:flex-row gap-6 rounded-3xl border border-border bg-card p-6 transition-all hover:shadow-md">
                <div className="sm:w-44 shrink-0 overflow-hidden rounded-2xl bg-soft-teal">
                  <Image
                    src={doc.image}
                    alt={doc.name}
                    width={420}
                    height={560}
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-col justify-between py-1">
                  <div>
                    <span className="inline-flex rounded-full bg-soft-lime px-3 py-1 text-xs font-medium text-ink">
                      {doc.role}
                    </span>
                    <h3 className="mt-3 text-2xl font-medium text-ink">
                      {doc.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {doc.bio}
                    </p>
                  </div>
                  <Link
                    href="/about"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-dark hover:text-primary"
                  >
                    Read profile
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials Bento Grid */}
      <section className="relative overflow-hidden border-y border-border bg-gradient-to-br from-soft-teal/45 via-soft-cream to-soft-lime/45">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 lg:py-24">
          <Reveal className="space-y-3 max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Patient Stories
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-ink">
              Trusted by families across Mumbai and beyond.
            </h2>
            <p className="text-xs text-muted-foreground">
              *Sample placeholder reviews shown for layout preview — ready to
              swap with verified Google reviews.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:grid-flow-dense gap-5">
            {CLINIC_INFO.testimonials.map((item, i) => {
              const isDark = item.featured;
              const placementClass =
                i === 0
                  ? "lg:col-start-1 lg:row-start-1 lg:row-span-2"
                  : i === 1
                    ? "lg:col-start-2 lg:row-start-1"
                    : i === 2
                      ? "lg:col-start-3 lg:row-start-1"
                      : i === 3
                        ? "lg:col-start-2 lg:row-start-2"
                        : i === 4
                          ? "lg:col-start-3 lg:row-start-2 lg:row-span-2"
                          : i === 5
                            ? "lg:col-start-1 lg:row-start-3"
                            : "lg:col-start-2 lg:row-start-3";

              return (
                <Reveal
                  key={item.name}
                  delay={i * 0.04}
                  className={placementClass}
                >
                  <figure
                    className={
                      isDark
                        ? "flex h-full flex-col justify-between rounded-2xl bg-ink p-7 sm:p-8 text-white shadow-lg"
                        : "flex h-full flex-col justify-between rounded-2xl border border-border/80 bg-white/95 backdrop-blur-xs p-6 shadow-xs transition-shadow hover:shadow-md"
                    }
                  >
                    <div className="space-y-5">
                      {isDark && (
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-white/90">
                            <span className="h-2 w-2 rounded-full bg-accent" />
                            {item.badge}
                          </span>
                          <div
                            className="flex gap-0.5"
                            aria-label="5 out of 5 stars"
                          >
                            {Array.from({ length: 5 }).map((_, starIdx) => (
                              <Star
                                key={starIdx}
                                className="h-3.5 w-3.5 fill-accent text-accent"
                              />
                            ))}
                          </div>
                        </div>
                      )}

                      <blockquote
                        className={
                          isDark
                            ? "font-serif text-xl sm:text-2xl leading-[1.35] text-white"
                            : "text-sm sm:text-[15px] leading-relaxed text-ink/90"
                        }
                      >
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                    </div>

                    <figcaption className="mt-7 flex items-end justify-between gap-4">
                      <div>
                        <p
                          className={
                            isDark
                              ? "text-sm font-semibold text-white"
                              : "text-sm font-semibold text-ink"
                          }
                        >
                          {item.name}
                        </p>
                        <p
                          className={
                            isDark
                              ? "text-xs text-white/65 mt-0.5"
                              : "text-xs text-muted-foreground mt-0.5"
                          }
                        >
                          {item.treatment}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className={
                          isDark
                            ? "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/15 font-serif text-sm font-medium text-accent border border-white/15"
                            : "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-soft-teal font-serif text-xs font-semibold text-primary-dark"
                        }
                      >
                        {item.initials}
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 sm:px-8 py-20 lg:py-24">
        <Reveal className="text-center space-y-3 mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            FAQ
          </p>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-ink">
            Common questions.
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <FaqAccordion items={CLINIC_INFO.faqs} />
        </Reveal>
      </section>

      {/* Calm Editorial CTA Band */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pb-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.25rem] bg-primary px-7 py-14 sm:px-14 sm:py-16 text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl"
            />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white">
                  Planning a visit to Lokhandwala?
                </h2>
                <p className="text-base text-white/85 leading-relaxed">
                  Find our clinic directions, phone numbers, and placeholder
                  timings on the Contact page — we&apos;re happy to help you
                  explore the right care plan.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-ink transition-all hover:bg-white"
                >
                  Clinic Location &amp; Info
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
