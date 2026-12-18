import { Hero } from "@/components/home/Hero";
import { ImpactOperationsSection } from "@/components/home/ImpactOperationsSection";
import { Header } from "@/components/home/Header";
import { WhatWeDoSection } from "@/components/home/WhatWeDoSection";
import { ImpactStatsSection } from "@/components/home/ImpactStatsSection";
import { WhyChooseCoompassSection } from "@/components/home/WhyChooseCoompassSection";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { HomepageFaqSection } from "@/components/home/HomepageFaqSection";

export default function Homepage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Header />

      <Hero />

      <WhatWeDoSection />

      <ImpactStatsSection />

      <WhyChooseCoompassSection />

      <ImpactOperationsSection />

      <HomepageFaqSection />

      <HomeCtaSection />

    </div>
  );
}
