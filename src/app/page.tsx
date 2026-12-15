import { PageLoader } from "@/components/PageLoader";
import { CustomCursor } from "@/components/CustomCursor";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { LiveOrderDemo } from "@/components/LiveOrderDemo";
import { BrandStatement } from "@/components/BrandStatement";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ApproachSection } from "@/components/ApproachSection";
import { TechEcosystemSection } from "@/components/TechEcosystemSection";
import { TimeEstimator } from "@/components/TimeEstimator";
import { WhyYptechSection } from "@/components/WhyYptechSection";
import { FoundersSection } from "@/components/FoundersSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <PageLoader />
      <CustomCursor />
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection />
        <LiveOrderDemo />
        <CapabilitiesSection />
        <TimeEstimator />
        <ApproachSection />
        <TechEcosystemSection />
        <WhyYptechSection />
        <BrandStatement />
        {/* <FoundersSection /> */}
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
