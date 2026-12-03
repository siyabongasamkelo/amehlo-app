import React from "react";
import { HomeNavbar } from "./components/HomeNavbar";
import { HeroSection } from "./components/HeroSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { OwnerBenefitsSection } from "./components/OwnerBenefitsSection";
import { FaqSection } from "./components/FaqSection";
import { HomeFooter } from "./components/HomeFooter";

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-zinc-950 font-sans selection:bg-orange-500 selection:text-white">
      <HomeNavbar />
      <main>
        <HeroSection />
        <HowItWorksSection />
        <OwnerBenefitsSection />
        <FaqSection />
      </main>
      <HomeFooter />
    </div>
  );
};
