"use client";

import Image from "next/image";

const PATIENT_PHOTOS = [
  {
    src: "/images/hero/patient-01.jpg",
    alt: "Dr. Nitesh Motwani and team with a smiling guest at Smile Concepts",
  },
  {
    src: "/images/hero/patient-02.jpg",
    alt: "Happy patient with Dr. Nitesh Motwani at Smile Concepts",
  },
  {
    src: "/images/hero/patient-03.jpg",
    alt: "Dr. Nitesh Motwani with a smiling guest in front of the clinic wall",
  },
  {
    src: "/images/hero/patient-04.jpg",
    alt: "Smile Concepts doctors welcoming happy guests at the clinic",
  },
  {
    src: "/images/hero/patient-05.jpg",
    alt: "Dr. Nitesh Motwani with a smiling guest at Smile Concepts Mumbai",
  },
  {
    src: "/images/hero/patient-06.jpg",
    alt: "Dr. Nitesh Motwani with guests in the Smile Concepts lounge",
  },
  {
    src: "/images/hero/patient-07.jpg",
    alt: "Dr. Nitesh Motwani and guest by the clinic awards shelf",
  },
];

export function PatientMarquee() {
  return (
    <div className="mt-12 lg:mt-16 space-y-4">
      <p className="text-center text-xs font-medium text-muted-foreground">
        Smiles from our Lokhandwala studio
      </p>

      <div
        className="marquee-wrapper relative overflow-hidden py-2"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          maskImage:
            "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        }}
      >
        <div className="animate-marquee-rtl flex w-max" style={{ animationDuration: "44s" }}>
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex shrink-0 items-center gap-4 pr-4"
            >
              {PATIENT_PHOTOS.map((photo) => (
                <div
                  key={`${dup}-${photo.src}`}
                  className="relative h-48 w-64 sm:h-56 sm:w-72 shrink-0 overflow-hidden rounded-2xl border border-border bg-card shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
                >
                  <Image
                    src={photo.src}
                    alt={dup === 0 ? photo.alt : ""}
                    fill
                    sizes="(max-width: 640px) 256px, 288px"
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
