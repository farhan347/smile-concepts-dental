import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { Reveal } from "@/components/reveal";
import { FaqAccordion } from "@/components/faq-accordion";
import { AnimatedStat } from "@/components/animated-stat";
import { ClinicWalkthrough } from "@/components/clinic-walkthrough";
import { PatientMarquee } from "@/components/patient-marquee";
import { StickyServicesStack } from "@/components/sticky-services-stack";

export default function HomePage() {
  return (
    <>
      {/* Sprintcart-inspired Architectural Hero with quiet team backdrop */}
      <section
        id="main-hero"
        className="relative scroll-mt-20 overflow-hidden border-b border-border bg-white"
      >
        {/* Supporting-actor team photo with seamless top & bottom dissolve */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-0 h-[78%]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, black 22%, black 58%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, black 22%, black 58%, transparent 100%)",
          }}
        >
          <Image
            src="/images/team-hd.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_24%] opacity-[0.42] grayscale-[12%]"
          />
        </div>
        {/* Soft center veil keeping headline & CTAs crisp and readable */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[78%] bg-[radial-gradient(ellipse_at_50%_40%,rgba(255,255,255,0.72)_0%,rgba(255,255,255,0.28)_52%,rgba(255,255,255,0.5)_100%)]"
        />

        <div className="relative z-10 pt-16 pb-12 lg:pt-24 lg:pb-16">
          <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
            <Reveal className="flex flex-col items-center space-y-6">
              <div className="inline-flex items-center gap-2 rounded-xl border border-border-accent bg-soft-teal px-3.5 py-1.5 text-xs font-medium text-primary">
                Est. {CLINIC_INFO.founded} · {CLINIC_INFO.neighborhood}
              </div>

              <h1 className="text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.75rem] max-w-3xl">
                Modern dental care, built around{" "}
                <span className="text-primary">comfort</span> and clarity
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground max-w-xl">
                Multi-specialty dentistry in Mumbai for smile makeovers, dental
                implants, clear aligners, and gentle preventive hygiene.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-white shadow-[0_2px_8px_rgba(22,127,115,0.18)] transition-colors duration-150 hover:bg-primary-dark"
                >
                  Explore treatments
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-border-strong bg-white px-6 py-3 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-secondary"
                >
                  Meet the doctors
                </Link>
              </div>

              <p className="pt-1 text-xs text-muted-foreground tabular-nums">
                {CLINIC_INFO.rating.score} / 5.0 from {CLINIC_INFO.rating.count}{" "}
                {CLINIC_INFO.rating.source} · 30+ specialist treatments
              </p>
            </Reveal>
          </div>

          <PatientMarquee />
        </div>
      </section>

      {/* Press & Media Recognitions */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12 lg:py-16">
          <div className="text-center space-y-2 mb-10">
            <p className="text-xs font-medium text-primary">In the spotlight</p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-foreground">
              Press &amp; media recognitions
            </h2>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto">
              Featured across leading Indian health and news publications.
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
                  className="flex shrink-0 items-center gap-16 sm:gap-20 pr-16 sm:pr-20"
                >
                  {CLINIC_INFO.pressLogos.map((logo) => (
                    <div
                      key={`${dup}-${logo.name}`}
                      className="flex shrink-0 items-center justify-center opacity-85 transition-opacity duration-150 hover:opacity-100"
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

      {/* Services Interactive Switcher (no scroll trap) */}
      <StickyServicesStack />

      {/* Who Are We Intro Statement */}
      <section className="border-t border-border bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 lg:py-24">
          <div className="grid gap-6 lg:grid-cols-12 items-start">
            <Reveal className="lg:col-span-4 pt-2">
              <p className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-primary"
                />
                Who are we?
              </p>
            </Reveal>

            <Reveal delay={0.05} className="lg:col-span-8">
              <h2 className="text-2xl sm:text-3xl lg:text-[2.5rem] font-normal leading-[1.22] tracking-[-0.025em] text-foreground max-w-3xl">
                At Smile Concepts, we believe everyone deserves a confident
                smile. Since {CLINIC_INFO.founded}, our Lokhandwala team has
                combined modern techniques with a calm, gentle approach tailored
                to every patient.
              </h2>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Static-Background Parallax Stats Band */}
      <section
        className="relative overflow-hidden border-y border-border bg-scroll md:bg-fixed bg-cover bg-center"
        style={{ backgroundImage: "url('/images/clinic/implant-room.jpg')" }}
      >
        <div aria-hidden="true" className="absolute inset-0 bg-ink/45" />
        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 py-20 lg:py-24">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 rounded-xl border border-white/25 bg-white/95 p-6 sm:p-8 shadow-[0_8px_24px_rgba(20,24,22,0.08)]">
            {CLINIC_INFO.stats.map((stat, i) => (
              <Reveal
                key={stat.label}
                delay={i * 0.04}
                className="flex flex-col items-center justify-center text-center px-4 py-4 sm:border-r sm:last:border-r-0 lg:border-r lg:last:border-r-0 border-border sm:[&:nth-child(2)]:border-r-0 lg:[&:nth-child(2)]:border-r"
              >
                <AnimatedStat
                  value={stat.value}
                  className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-foreground tabular-nums"
                />
                <p className="mt-2 text-sm text-muted-foreground">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ONLY scroll-driven tour on the page: Framed 6-room Clinic Walk-In (1 → 3 → 2 → 4 → 5 → 6) */}
      <ClinicWalkthrough />

      {/* Meet the Founders Preview */}
      <section
        id="lead-specialists"
        className="mx-auto max-w-6xl scroll-mt-20 px-5 sm:px-8 py-20 lg:py-24"
      >
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-primary">Lead specialists</p>
            <h2 className="text-3xl sm:text-[2.5rem] font-semibold tracking-[-0.025em] text-foreground">
              Led by doctors who listen first
            </h2>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border-strong bg-white px-4 py-2 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-secondary shrink-0"
          >
            Our full story
            <ArrowUpRight className="h-4 w-4 text-primary" strokeWidth={1.6} />
          </Link>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {CLINIC_INFO.founders.map((doc, i) => (
            <Reveal key={doc.name} delay={i * 0.06}>
              <div className="flex flex-col sm:flex-row gap-6 rounded-xl border border-border bg-white p-5 sm:p-6 shadow-[0_2px_8px_rgba(20,24,22,0.035)] transition-colors duration-150 hover:border-border-strong">
                <div className="sm:w-44 shrink-0 overflow-hidden rounded-xl bg-secondary">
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
                    <span className="inline-flex rounded-lg border border-border-accent bg-soft-teal px-2.5 py-1 text-xs font-medium text-primary">
                      {doc.role}
                    </span>
                    <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-foreground">
                      {doc.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {doc.bio}
                    </p>
                  </div>
                  <Link
                    href="/about"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-dark transition-colors duration-150"
                  >
                    Read profile
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Patient Stories Bento Grid */}
      <section className="border-y border-border bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 lg:py-24">
          <Reveal className="space-y-2 max-w-2xl mb-12">
            <p className="text-xs font-medium text-primary">Patient stories</p>
            <h2 className="text-3xl sm:text-[2.5rem] font-semibold tracking-[-0.025em] text-foreground">
              Trusted by families across Mumbai and beyond
            </h2>
            <p className="text-xs text-muted-foreground">
              Sample placeholder reviews shown for layout preview — ready to
              replace with verified Google reviews.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:grid-flow-dense gap-4">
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
                        ? "flex h-full flex-col justify-between rounded-xl bg-ink p-7 text-white"
                        : "flex h-full flex-col justify-between rounded-xl border border-border bg-background p-6"
                    }
                  >
                    <div className="space-y-5">
                      {isDark && (
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-accent">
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
                            ? "text-xl sm:text-2xl font-medium leading-[1.35] tracking-[-0.015em] text-white"
                            : "text-sm sm:text-[15px] leading-relaxed text-foreground/90"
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
                              ? "text-sm font-medium text-white"
                              : "text-sm font-medium text-foreground"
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
                            ? "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-xs font-semibold text-accent border border-white/10"
                            : "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-soft-teal text-xs font-semibold text-primary border border-border-accent"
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
        <Reveal className="text-center space-y-2 mb-12">
          <p className="text-xs font-medium text-primary">FAQ</p>
          <h2 className="text-3xl sm:text-[2.5rem] font-semibold tracking-[-0.025em] text-foreground">
            Common questions
          </h2>
        </Reveal>
        <Reveal delay={0.06}>
          <FaqAccordion items={CLINIC_INFO.faqs} />
        </Reveal>
      </section>

      {/* Architectural Dark CTA Band */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pb-20">
        <Reveal>
          <div className="rounded-xl bg-ink px-7 py-12 sm:px-12 sm:py-14 text-white">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-white">
                  Planning a visit to Lokhandwala
                </h2>
                <p className="text-base text-white/75 leading-relaxed">
                  Find our clinic directions, phone numbers, and timings on the
                  Contact page.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-white"
                >
                  Clinic location &amp; info
                  <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
