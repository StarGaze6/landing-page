import type { Metadata } from "next";
import HeroSection from "@/common/components/layout/hero-section";
import Navbar from "@/common/components/layout/navbar";
import Specialization from "@/common/components/layout/specialization";
import WhoWeAre from "@/common/components/layout/who-we-are";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL!;

export const metadata: Metadata = {
  title:
    "Standard Interior Pvt. Ltd — Trusted Interior Design Company in Nepal",
  description:
    "Standard Interior Pvt. Ltd offers expert interior and exterior design services in Nepal — including false ceiling, flooring, furniture, lighting, Vaastu consultation, and site supervision.",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title:
      "Standard Interior Pvt. Ltd — Trusted Interior Design Company in Nepal",
    description:
      "Expert interior and exterior design services in Lalitpur, Nepal. False ceiling, flooring, furniture, lighting, landscape & Vaastu consultation.",
    url: siteUrl,
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Standard Interior Pvt. Ltd Projects",
      },
    ],
  },
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="w-full min-h-screen">
        <HeroSection />
        <WhoWeAre />
        <Specialization />
      </main>
    </>
  );
}
