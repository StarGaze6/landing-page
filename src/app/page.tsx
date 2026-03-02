import ContactUs from "@/common/components/layout/ContactUs";
import Footer from "@/common/components/layout/Footer";
import HeroSection from "@/common/components/layout/hero-section";
import Navbar from "@/common/components/layout/navbar";
import OurProjects from "@/common/components/layout/OurProjects";
import Specialization from "@/common/components/layout/specialization";
import TeamMembers from "@/common/components/layout/TeamMembers";
import WhoWeAre from "@/common/components/layout/who-we-are";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <WhoWeAre />
      <Specialization />
      <OurProjects />
      <TeamMembers />
      <ContactUs />
      <Footer />
    </>
  );
}
