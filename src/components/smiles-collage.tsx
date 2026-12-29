import Image from "next/image";

interface CollagePhoto {
  src: string;
  alt: string;
  aspectClass: string;
}

const LEFT_COL: CollagePhoto[] = [
  {
    src: "/images/hero/patient-01.jpg",
    alt: "Dr. Nitesh Motwani and team with a smiling guest at Smile Concepts",
    aspectClass: "aspect-[4/3]",
  },
  {
    src: "/images/hero/patient-02.jpg",
    alt: "Happy patient with Dr. Nitesh Motwani at Smile Concepts",
    aspectClass: "aspect-[4/3]",
  },
];

const CENTER_COL: CollagePhoto[] = [
  {
    src: "/images/hero/patient-03.jpg",
    alt: "Dr. Nitesh Motwani with a smiling guest in front of the clinic wall",
    aspectClass: "aspect-[16/10]",
  },
  {
    src: "/images/hero/patient-04.jpg",
    alt: "Smile Concepts doctors welcoming happy guests at the clinic",
    aspectClass: "aspect-[4/3]",
  },
  {
    src: "/images/hero/patient-06.jpg",
    alt: "Dr. Nitesh Motwani with guests in the Smile Concepts lounge",
    aspectClass: "aspect-[16/10]",
  },
];

const RIGHT_COL: CollagePhoto[] = [
  {
    src: "/images/hero/patient-05.jpg",
    alt: "Dr. Nitesh Motwani with a smiling guest at Smile Concepts Mumbai",
    aspectClass: "aspect-[4/3]",
  },
  {
    src: "/images/hero/patient-07.jpg",
    alt: "Dr. Nitesh Motwani and guest by the clinic awards shelf",
    aspectClass: "aspect-[4/3]",
  },
];

function PhotoTile({ photo }: { photo: CollagePhoto }) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-border bg-secondary shadow-[0_2px_10px_rgba(20,24,22,0.04)] ${photo.aspectClass}`}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover object-top"
      />
    </div>
  );
}

export function SmilesCollage() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 mt-12 lg:mt-16 space-y-8">
      <div className="text-center space-y-1.5">
        <p className="text-xs font-medium text-primary">Patient highlights</p>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-foreground">
          Smiles from our <span className="text-primary">Lokhandwala</span>{" "}
          studio
        </h2>
      </div>

      {/* Clean 3-column staggered collage — all 7 real photos, no links or text overlays */}
      <div className="grid gap-4 md:grid-cols-3 md:items-start">
        <div className="flex flex-col gap-4 md:mt-10">
          {LEFT_COL.map((photo) => (
            <PhotoTile key={photo.src} photo={photo} />
          ))}
        </div>

        <div className="flex flex-col gap-4">
          {CENTER_COL.map((photo) => (
            <PhotoTile key={photo.src} photo={photo} />
          ))}
        </div>

        <div className="flex flex-col gap-4 md:mt-14">
          {RIGHT_COL.map((photo) => (
            <PhotoTile key={photo.src} photo={photo} />
          ))}
        </div>
      </div>

      <p className="text-center text-sm text-muted-foreground max-w-md mx-auto">
        Real patients, celebrity guests, and doctors photographed inside our
        Andheri West clinic.
      </p>
    </div>
  );
}
