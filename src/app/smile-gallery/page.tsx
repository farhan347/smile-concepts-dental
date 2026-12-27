import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { GalleryGrid } from "@/components/gallery-grid";

export const metadata: Metadata = {
  title: "Smile Gallery",
  description:
    "Explore sample smile makeover, dental implant, and orthodontic case layouts at Smile Concepts Dental Clinic in Mumbai.",
};

export default function SmileGalleryPage() {
  return (
    <div className="pb-24">
      <section className="bg-gradient-to-b from-soft-lime/65 to-background border-b border-border">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 lg:py-20">
          <Reveal className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Smile Gallery
            </p>
            <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-ink">
              Real craftsmanship, natural results.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              Filter by treatment category below. Before/after slots currently
              hold curated placeholders ready for verified clinic photography.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-14 lg:py-16">
        <GalleryGrid />
      </section>
    </div>
  );
}
