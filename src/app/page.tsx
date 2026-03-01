import HeroSection from "@/common/components/layout/hero-section";
import Navbar from "@/common/components/layout/navbar";
import OurProjects from "@/common/components/layout/OurProjects";
import Specialization from "@/common/components/layout/specialization";
import WhoWeAre from "@/common/components/layout/who-we-are";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="w-full min-h-screen">
        <HeroSection />
        <WhoWeAre />
        <Specialization />
        <OurProjects />
      </main>
    </>
  );
}