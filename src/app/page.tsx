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
      {/* Main Hero */}
      <section
        id="main-hero"
        className="relative scroll-mt-20 bg-background"
      >
        <div className="pt-16 pb-12 lg:pt-24 lg:pb-16">
          <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
            <Reveal className="flex flex-col items-center space-y-6">
              <p className="text-sm text-muted-foreground">
                Smile Concepts Dental Clinic · Est. {CLINIC_INFO.founded} ·{" "}
                {CLINIC_INFO.neighborhood}
              </p>

              <h1 className="text-4xl font-medium leading-[1.06] tracking-[-0.025em] text-ink sm:text-5xl lg:text-[4rem] max-w-3xl">
                Dentistry that feels{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 text-primary-dark">calm</span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-0 right-0 h-2.5 bg-accent/50 -z-0"
                  />
                </span>
                , unhurried, and built around your comfort
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground max-w-xl">
                Multi-specialty dental care in Mumbai for smile makeovers,
                dental implants, clear aligners, and gentle preventive hygiene.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-[10px] bg-primary px-6 py-3 text-sm font-medium text-white shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-[background-color,transform] duration-150 hover:bg-primary-dark active:scale-[0.98]"
                >
                  Explore treatments
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-[10px] border border-border bg-white px-6 py-3 text-sm font-medium text-ink transition-colors duration-150 hover:bg-secondary"
                >
                  Meet the doctors
                </Link>
              </div>

              <p className="pt-2 text-xs text-muted-foreground tabular-nums">
                {CLINIC_INFO.rating.score} / 5.0 from {CLINIC_INFO.rating.count}{" "}
                {CLINIC_INFO.rating.source} · 30+ specialist treatments
              </p>
            </Reveal>
          </div>

          <PatientMarquee />
        </div>
      </section>

      {/* Press & Media Recognitions */}
      <section className="border-y border-border bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12 lg:py-16">
          <div className="text-center space-y-2 mb-10">
            <p className="text-xs font-medium text-primary-dark">
              In the spotlight
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-ink">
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

      {/* Sticky Services Stack */}
      <StickyServicesStack />

      {/* Static-Background Parallax Stats Band */}
      <section
        className="relative overflow-hidden border-y border-border bg-scroll md:bg-fixed bg-cover bg-center"
        style={{ backgroundImage: "url('/images/clinic/implant-room.jpg')" }}
      >
        <div aria-hidden="true" className="absolute inset-0 bg-ink/45" />
        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 py-20 lg:py-24">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 rounded-2xl border border-white/25 bg-white/95 p-6 sm:p-8 shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
            {CLINIC_INFO.stats.map((stat, i) => (
              <Reveal
                key={stat.label}
                delay={i * 0.04}
                className="flex flex-col items-center justify-center text-center px-4 py-4 sm:border-r sm:last:border-r-0 lg:border-r lg:last:border-r-0 border-border sm:[&:nth-child(2)]:border-r-0 lg:[&:nth-child(2)]:border-r"
              >
                <AnimatedStat
                  value={stat.value}
                  className="font-serif text-4xl sm:text-5xl font-medium text-ink tabular-nums"
                />
                <p className="mt-2 text-sm text-muted-foreground">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Clinic Room Tour (Order: 1 -> 3 -> 2 -> 4 -> 5 -> 6) */}
      <ClinicWalkthrough />

      {/* Meet the Founders Preview */}
      <section
        id="lead-specialists"
        className="mx-auto max-w-6xl scroll-mt-20 px-5 sm:px-8 py-20 lg:py-24"
      >
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-primary-dark">
              Lead specialists
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-ink">
              Led by doctors who listen first
            </h2>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-dark hover:text-ink transition-colors duration-150 shrink-0"
          >
            Our full story
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
          </Link>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {CLINIC_INFO.founders.map((doc, i) => (
            <Reveal key={doc.name} delay={i * 0.06}>
              <div className="flex flex-col sm:flex-row gap-6 rounded-2xl border border-border bg-white p-5 sm:p-6 transition-colors duration-150 hover:border-ink/20">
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
                    <p className="text-xs font-medium text-primary-dark">
                      {doc.role}
                    </p>
                    <h3 className="mt-2 text-2xl font-medium text-ink">
                      {doc.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {doc.bio}
                    </p>
                  </div>
                  <Link
                    href="/about"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-ink hover:text-primary-dark transition-colors duration-150"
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
      <section className="border-y border-border bg-secondary/60">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 lg:py-24">
          <Reveal className="space-y-2 max-w-2xl mb-12">
            <p className="text-xs font-medium text-primary-dark">
              Patient stories
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-ink">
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
                        ? "flex h-full flex-col justify-between rounded-2xl bg-ink p-7 text-white"
                        : "flex h-full flex-col justify-between rounded-2xl border border-border bg-white p-6"
                    }
                  >
                    <div className="space-y-5">
                      {isDark && (
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-white/80">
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
                              ? "text-sm font-medium text-white"
                              : "text-sm font-medium text-ink"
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
                            ? "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-white/12 font-serif text-xs font-medium text-accent border border-white/10"
                            : "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-secondary font-serif text-xs font-medium text-muted-foreground"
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
          <p className="text-xs font-medium text-primary-dark">FAQ</p>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-ink">
            Common questions
          </h2>
        </Reveal>
        <Reveal delay={0.06}>
          <FaqAccordion items={CLINIC_INFO.faqs} />
        </Reveal>
      </section>

      {/* Quiet Editorial CTA Band */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pb-20">
        <Reveal>
          <div className="rounded-2xl bg-ink px-7 py-12 sm:px-12 sm:py-14 text-white">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-white">
                  Planning a visit to Lokhandwala
                </h2>
                <p className="text-base text-white/80 leading-relaxed">
                  Find our clinic directions, phone numbers, and timings on the
                  Contact page.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-[10px] bg-accent px-6 py-3 text-sm font-medium text-ink transition-colors duration-150 hover:bg-white"
                >
                  Clinic location &amp; info
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
