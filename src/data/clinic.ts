export const CLINIC_INFO = {
  name: "Smile Concepts",
  fullName: "Smile Concepts Dental Clinic",
  tagline:
    "Boutique, multi-specialty dental care crafted around comfort, precision, and natural smiles.",
  founded: 2011,
  city: "Mumbai",
  neighborhood: "Lokhandwala Complex, Andheri West",
  address:
    "201, Vastu Precinct, Lokhandwala Complex Road (Opposite Mercedes Showroom), Shastri Nagar, Andheri West, Mumbai, Maharashtra 400053",
  phones: ["+91 9967 000 707", "+91 8424 000 707"],
  email: "smileconceptsdentalclinic@gmail.com",
  hours: [
    { days: "Monday – Friday", time: "10:00 AM – 8:00 PM" },
    { days: "Saturday", time: "10:00 AM – 6:00 PM" },
    { days: "Sunday", time: "By Prior Appointment" },
  ],
  hoursNote: "Placeholder schedule — confirm final clinic timings.",
  website: "https://www.smileconcepts.in/",
  rating: {
    score: "4.9",
    count: "638+",
    source: "Google Reviews",
  },
  stats: [
    { value: "5,283+", label: "Implants Placed" },
    { value: "5+", label: "Doctors" },
    { value: "5,486+", label: "Patients" },
    { value: "638+", label: "Google Reviews" },
  ],
  pressLogos: [
    {
      name: "Inshorts",
      src: "/images/press/inshorts.png",
      width: 472,
      height: 200,
      heightClass: "h-9 sm:h-10",
    },
    {
      name: "BW Wellbeing World",
      src: "/images/press/bw-wellbeing.webp",
      width: 300,
      height: 100,
      heightClass: "h-9 sm:h-10",
    },
    {
      name: "Health Dialogues",
      src: "/images/press/health-dialogues.png",
      width: 692,
      height: 150,
      heightClass: "h-8 sm:h-9",
    },
    {
      name: "ETV Bharat",
      src: "/images/press/etv-bharat.png",
      width: 150,
      height: 150,
      heightClass: "h-11 sm:h-12",
    },
    {
      name: "HerZindagi",
      src: "/images/press/herzindagi.png",
      width: 2560,
      height: 590,
      heightClass: "h-7 sm:h-8",
    },
    {
      name: "Hindustan Times",
      src: "/images/press/hindustan-times.png",
      width: 458,
      height: 50,
      heightClass: "h-5 sm:h-6",
    },
    {
      name: "News18",
      src: "/images/press/news18.png",
      width: 180,
      height: 70,
      heightClass: "h-8 sm:h-9",
    },
  ],
  founders: [
    {
      name: "Dr. Nitesh Motwani",
      role: "Oral & Maxillofacial Surgeon",
      image: "/images/dr-nitesh.jpg",
      credentials: "MDS · Implantology & Oral Surgery",
      bio: "Specializes in precision dental implants, All-on-4 / All-on-6 rehabilitation, complex extractions, and trauma care — known for calm, minimally invasive surgical technique.",
      highlights: [
        "Single, multi-tooth & full-arch implant systems",
        "Basal & zygomatic implant expertise",
        "Painless wisdom tooth & minor oral surgeries",
      ],
    },
    {
      name: "Dr. Nikita Motwani",
      role: "Cosmetic & Restorative Dentist",
      image: "/images/dr-nikita.jpg",
      credentials: "MDS · Aesthetic & Restorative Dentistry",
      bio: "Focuses on smile design, ultra-thin porcelain veneers, biomimetic restorations, and gentle root canal therapy — blending clinical artistry with natural facial harmony.",
      highlights: [
        "Single-day smile makeovers & veneers",
        "Clear aligners & aesthetic teeth whitening",
        "Calm, anxiety-free restorative care",
      ],
    },
  ],
  serviceCategories: [
    {
      slug: "cosmetic",
      title: "Cosmetic & Smile Design",
      short: "Porcelain veneers, whitening, and single-day smile makeovers designed around your natural features.",
      tint: "bg-soft-lime",
      icon: "sparkles",
      treatments: [
        {
          name: "Porcelain Veneers",
          detail: "Ultra-thin, stain-resistant ceramic shells crafted for symmetrical, luminous smiles.",
        },
        {
          name: "Single-Day Smile Makeovers",
          detail: "Digital smile preview and tailored aesthetic transformations with minimal visits.",
        },
        {
          name: "Teeth Whitening",
          detail: "Gentle in-clinic brightening designed to lift deep stains while protecting enamel.",
        },
        {
          name: "Crowns & Bridges",
          detail: "Metal-free zirconia and ceramic restorations matched seamlessly to your natural shade.",
        },
        {
          name: "Tooth-Colored Fillings",
          detail: "Invisible composite bonding to repair chips, gaps, or cavities conservatively.",
        },
      ],
    },
    {
      slug: "implants",
      title: "Implants & Oral Surgery",
      short: "Predictable, long-lasting tooth replacement and gentle surgical care led by a specialist surgeon.",
      tint: "bg-soft-teal",
      icon: "shield",
      treatments: [
        {
          name: "Single & Multi-Tooth Implants",
          detail: "Biocompatible titanium implants for stable, natural-feeling tooth replacement.",
        },
        {
          name: "All-on-4 / All-on-6 Full Arch",
          detail: "Fixed full-arch smiles engineered for comfort, chewing strength, and confidence.",
        },
        {
          name: "Basal & Zygomatic Implants",
          detail: "Advanced options for complex cases with reduced jawbone volume.",
        },
        {
          name: "Wisdom Tooth Extractions",
          detail: "Comfort-first surgical removal with clear recovery guidance and gentle follow-up.",
        },
      ],
    },
    {
      slug: "orthodontics",
      title: "Aligners & Orthodontics",
      short: "Discreet clear aligners and modern braces for balanced bites and effortlessly straight teeth.",
      tint: "bg-soft-cream",
      icon: "smile",
      treatments: [
        {
          name: "Clear Aligners (Invisalign)",
          detail: "Removable, virtually invisible trays mapped digitally for predictable alignment.",
        },
        {
          name: "Self-Ligating & Ceramic Braces",
          detail: "Streamlined braces offering efficient movement with a subtle appearance.",
        },
        {
          name: "Retainers & Bite Refinement",
          detail: "Custom retention plans that preserve your aligned smile for years to come.",
        },
      ],
    },
    {
      slug: "preventive",
      title: "Preventive & General Care",
      short: "Air-flow GBT hygiene, painless root canals, and gentle family & pediatric dentistry.",
      tint: "bg-soft-sky",
      icon: "heart",
      treatments: [
        {
          name: "GBT Guided Biofilm Therapy",
          detail: "Warm-water, non-abrasive Swiss cleaning protocol for spotless, sensitive-safe teeth.",
        },
        {
          name: "Painless Root Canal Therapy",
          detail: "Modern endodontic precision focused on preserving your natural tooth comfortably.",
        },
        {
          name: "Gum Health & Laser Care",
          detail: "Targeted periodontal maintenance to protect the foundation of every smile.",
        },
        {
          name: "Pediatric Dental Care",
          detail: "Patient, reassuring first visits designed to build lifelong healthy habits.",
        },
      ],
    },
    {
      slug: "specialized",
      title: "Specialized & Global Care",
      short: "Relief for jaw tension and sleep concerns, plus coordinated itineraries for international guests.",
      tint: "bg-soft-teal",
      icon: "globe",
      treatments: [
        {
          name: "TMD & Jaw Tension Relief",
          detail: "Diagnostic evaluation and conservative therapy for clenching, clicking, and pain.",
        },
        {
          name: "Sleep Apnea Solutions",
          detail: "Custom oral appliances supporting quieter, more restful breathing overnight.",
        },
        {
          name: "Dental Tourism Packages",
          detail: "Streamlined scheduling and treatment planning for visiting international patients.",
        },
      ],
    },
  ],
  testimonials: [
    {
      quote:
        "I used to dread dental visits, yet walking into Smile Concepts felt more like a calm studio. Dr. Nikita explained every step clearly and my veneers look completely natural.",
      name: "Ananya S.",
      treatment: "Porcelain Veneers",
      badge: "Smile Makeover",
      initials: "AS",
      featured: true,
      note: "Placeholder review",
    },
    {
      quote:
        "Dr. Nitesh handled my implant procedure with remarkable precision and zero rush. Recovery felt genuinely effortless.",
      name: "Rohan M.",
      treatment: "Dental Implants",
      badge: "Implants",
      initials: "RM",
      featured: false,
      note: "Placeholder review",
    },
    {
      quote:
        "Clear aligners completely transformed my smile without getting in the way of meetings or travel.",
      name: "Vikram D.",
      treatment: "Invisalign Aligners",
      badge: "Orthodontics",
      initials: "VD",
      featured: false,
      note: "Placeholder review",
    },
    {
      quote:
        "The GBT cleaning alone changed how we feel about checkups — warm, gentle, and remarkably thorough.",
      name: "Priya & Kabir D.",
      treatment: "Preventive Care",
      badge: "GBT Hygiene",
      initials: "PK",
      featured: false,
      note: "Placeholder review",
    },
    {
      quote:
        "Flew in from London for a week and had my full consultation, digital preview, and smile plan completed seamlessly. Boutique standards and genuine warmth at every single touchpoint.",
      name: "Meera K.",
      treatment: "Dental Tourism Guest",
      badge: "Global Guest",
      initials: "MK",
      featured: true,
      note: "Placeholder review",
    },
    {
      quote:
        "Finally found a clinic in Lokhandwala that listens first and never recommends anything unnecessary.",
      name: "Neha K.",
      treatment: "Teeth Whitening",
      badge: "Cosmetic",
      initials: "NK",
      featured: false,
      note: "Placeholder review",
    },
    {
      quote:
        "My root canal was calm and pain-free from start to finish — honestly surprised how comfortable it was.",
      name: "Siddharth N.",
      treatment: "Root Canal Therapy",
      badge: "Endodontics",
      initials: "SN",
      featured: false,
      note: "Placeholder review",
    },
  ],
  faqs: [
    {
      q: "What makes Smile Concepts feel different from a typical dental clinic?",
      a: "We designed our Andheri West studio around calm, unhurried appointments, gentle technologies like warm-water GBT cleaning, and specialist-led planning so you always know what to expect.",
    },
    {
      q: "Can I preview my smile makeover before starting treatment?",
      a: "Yes. For cosmetic treatments such as porcelain veneers or Invisalign, we walk you through digital mockups and shade matching before any irreversible step.",
    },
    {
      q: "Are procedures like root canals or implants painful?",
      a: "Patient comfort comes first. With modern local anesthesia, minimally invasive protocols, and a calm pace, most patients report feeling relaxed and surprised by how easy the visit felt.",
    },
    {
      q: "Do you welcome international and out-of-town patients?",
      a: "Yes. Our clinic coordinates condensed treatment timelines for visiting guests traveling to Mumbai for smile makeovers, implants, and restorative care.",
    },
    {
      q: "Where is the clinic located?",
      a: "We are at 201, Vastu Precinct, Lokhandwala Complex Road (opposite the Mercedes Showroom), Shastri Nagar, Andheri West, Mumbai.",
    },
  ],
  galleryCases: [
    {
      id: "case-1",
      title: "Natural Porcelain Veneers",
      category: "Cosmetic",
      duration: "2 Visits",
      summary:
        "Balanced shape, gentle edge translucency, and subtle shade brightening tailored to the patient's facial proportions.",
      tint: "bg-soft-lime",
      beforeLabel: "Placeholder · Before (uneven edges & mild discoloration)",
      afterLabel: "Placeholder · After (natural luminous porcelain veneers)",
    },
    {
      id: "case-2",
      title: "Full-Arch Implant Restoration",
      category: "Implants",
      duration: "Staged Plan",
      summary:
        "Restored chewing confidence and natural lip support with precision-guided fixed implants.",
      tint: "bg-soft-teal",
      beforeLabel: "Placeholder · Before (worn, missing teeth)",
      afterLabel: "Placeholder · After (fixed ceramic full-arch smile)",
    },
    {
      id: "case-3",
      title: "Invisalign Clear Aligners",
      category: "Orthodontics",
      duration: "9 Months",
      summary:
        "Closed front spacing and refined arch alignment discreetly with zero metal brackets.",
      tint: "bg-soft-cream",
      beforeLabel: "Placeholder · Before (crowding & spacing)",
      afterLabel: "Placeholder · After (aligned, balanced smile)",
    },
    {
      id: "case-4",
      title: "Single-Visit Whitening & Bonding",
      category: "Cosmetic",
      duration: "1 Visit",
      summary:
        "Conservative enamel-safe brightening paired with micro-bonding to smooth small chips.",
      tint: "bg-soft-sky",
      beforeLabel: "Placeholder · Before (surface staining & small chip)",
      afterLabel: "Placeholder · After (fresh, seamless finish)",
    },
    {
      id: "case-5",
      title: "Ceramic Crowns & Gum Harmony",
      category: "Restorative",
      duration: "2 Visits",
      summary:
        "Replaced aging metal-backed crowns with lifelike zirconia matched to healthy gums.",
      tint: "bg-soft-lime",
      beforeLabel: "Placeholder · Before (mismatched older crowns)",
      afterLabel: "Placeholder · After (seamless zirconia crowns)",
    },
    {
      id: "case-6",
      title: "Boutique Studio Experience",
      category: "Studio",
      duration: "Lokhandwala",
      summary:
        "Sunlight, calm acoustics, and sterilization-first suites built to put nervous visitors at ease.",
      tint: "bg-soft-teal",
      image: "/images/clinic-suite.jpg",
    },
  ],
} as const;
