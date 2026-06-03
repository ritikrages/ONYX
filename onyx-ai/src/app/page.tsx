import React from "react";
import PublicLandingNavbar from "@/components/landing/PublicLandingNavbar";
import HeroSection from "@/components/landing/HeroSection";
import ShowcaseSection from "@/components/landing/ShowcaseSection";
import PublicAdaptiveIntelligenceStory from "@/components/landing/PublicAdaptiveIntelligenceStory";
import InstitutionShowcaseSection from "@/components/landing/InstitutionShowcaseSection";
import TutorPreviewCard from "@/components/landing/TutorPreviewCard";
import CinematicFooter from "@/components/landing/CinematicFooter";

export default function Home() {
  return (
    <div className="relative">
      <PublicLandingNavbar />

      {/* Landing cinematic background is handled by root layout */}
      <main className="pt-20">
        <HeroSection />
        <ShowcaseSection />
        <PublicAdaptiveIntelligenceStory />
        <InstitutionShowcaseSection />
        <TutorPreviewCard />

        <div className="mt-10">
          <CinematicFooter />
        </div>
      </main>
    </div>
  );
}




