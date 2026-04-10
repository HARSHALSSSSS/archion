import AnnouncementHeader from "@/components/sections/announcement-header";
import Navbar from "@/components/sections/navbar";
import HeroSection from "@/components/sections/hero";
import InfrastructureSection from "@/components/sections/infrastructure-section";
import LiveCompetitions from "@/components/sections/live-competitions";
import OcpiSection from "@/components/sections/ocpi-section";
import FeaturesShowcase from "@/components/sections/features-showcase";
import ArsenalSection from "@/components/sections/arsenal-section";
import TeamEngines from "@/components/sections/team-engines";
import NewsSection from "@/components/sections/news-section";
import GpuInfrastructure from "@/components/sections/gpu-infrastructure";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground">
      <AnnouncementHeader />
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <InfrastructureSection />
        <LiveCompetitions />
        <OcpiSection />
        <FeaturesShowcase />
        <ArsenalSection />
        <NewsSection />
        <GpuInfrastructure />
        <TeamEngines />
      </main>
      <Footer />
    </div>
  );
}
