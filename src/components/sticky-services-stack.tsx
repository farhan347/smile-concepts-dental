import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";

const SERVICE_MEDIA: Record<string, { tag: string; src: string; alt: string }> = {
  cosmetic: {
    tag: "Cosmetic",
    src: "/images/services/cosmetic.jpg",
    alt: "Bright natural smile makeover and porcelain veneers",
  },
  implants: {
    tag: "Implants",
    src: "/images/services/implants.jpg",
    alt: "3D titanium dental implant cross-section model",
  },
  orthodontics: {
    tag: "Aligners",
    src: "/images/services/orthodontics.jpg",
    alt: "Clear Invisalign aligner tray held above its case",
  },
  preventive: {
    tag: "Preventive",
    src: "/images/services/preventive.jpg",
    alt: "Before and after clean bright teeth comparison",
  },
  specialized: {
    tag: "Specialized",
    src: "/images/clinic/central-clinic.jpg",
    alt: "Sunlit Smile Concepts dental bay and equipment suite",
  },
};

export function StickyServicesStack() {
  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20 lg:py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-primary-dark">
            Multi-specialty care
          </p>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-ink">
            Treatments under one quiet roof
          </h2>
        </div>
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-dark hover:text-ink transition-colors duration-150 shrink-0"
        >
          View all treatments
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
        </Link>
      </div>

      {/* Properly padded sticky overlapping cards */}
      <div className="relative space-y-5">
        {CLINIC_INFO.serviceCategories.map((cat, i) => {
          const topOffset = 92 + i * 20;
          const media = SERVICE_MEDIA[cat.slug] ?? SERVICE_MEDIA.specialized;
          const surfaceClass = i % 2 === 0 ? "bg-white" : "bg-soft-cream";

          return (
            <article
              key={cat.slug}
              style={{ top: `${topOffset}px`, zIndex: i + 1 }}
              className={`sticky rounded-2xl border border-border ${surfaceClass} px-6 py-7 sm:px-10 sm:py-10 shadow-[0_8px_30px_rgba(15,36,35,0.06)]`}
            >
              <div className="grid gap-6 md:grid-cols-12 md:gap-8 items-center">
                {/* Index number + quiet tag with proper left breathing room */}
                <div className="md:col-span-2 flex items-baseline md:flex-col md:items-start gap-3 md:gap-2">
                  <span className="font-serif text-5xl sm:text-6xl font-medium leading-none text-ink tabular-nums">
                    {i + 1}
                  </span>
                  <span className="text-xs font-medium text-primary-dark">
                    {media.tag}
                  </span>
                </div>

                {/* Title, description & action */}
                <div className="md:col-span-5 space-y-4">
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium leading-[1.15] tracking-[-0.02em] text-ink">
                    {cat.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                    {cat.short}
                  </p>
                  <div className="flex flex-wrap items-center gap-5 pt-2">
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {cat.treatments.length} procedures
                    </span>
                    <Link
                      href={`/services#${cat.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-dark hover:text-ink transition-colors duration-150"
                    >
                      Explore treatments
                      <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                    </Link>
                  </div>
                </div>

                {/* Crisp, real dental treatment / equipment photo */}
                <div className="md:col-span-5">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-secondary">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
