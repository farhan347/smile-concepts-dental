import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FloatingContact } from "@/components/floating-contact";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Smile Concepts Dental Clinic | Multi-Specialty Dental Care in Mumbai",
    template: "%s | Smile Concepts Dental Clinic",
  },
  description:
    "Modern boutique multi-specialty dental clinic in Lokhandwala Complex, Andheri West, Mumbai. Smile makeovers, dental implants, Invisalign & gentle preventive care since 2011.",
  openGraph: {
    title: "Smile Concepts Dental Clinic | Andheri West, Mumbai",
    description:
      "Multi-specialty dental care for smile makeovers, implants, clear aligners, and gentle preventive hygiene in Lokhandwala, Mumbai.",
    type: "website",
    locale: "en_IN",
    siteName: "Smile Concepts Dental Clinic",
    images: [
      {
        url: "/images/team-hd.jpg",
        width: 1248,
        height: 832,
        alt: "Smile Concepts Dental Clinic Team in Mumbai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Smile Concepts Dental Clinic | Andheri West, Mumbai",
    description:
      "Boutique multi-specialty dental care in Lokhandwala, Mumbai since 2011.",
    images: ["/images/team-hd.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
