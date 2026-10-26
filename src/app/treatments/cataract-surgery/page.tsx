import type { Metadata } from "next";
import { HomeInteractions } from "@/components/shared/interaction-provider";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { Header } from "@/components/sections/header";
import { Footer } from "@/components/sections/footer";
import { CataractHero } from "@/components/cataract/cataract-hero";
import { CataractIntro } from "@/components/cataract/cataract-intro";
import { WhatIsSurgery } from "@/components/cataract/what-is-surgery";
import { RiskFactors } from "@/components/cataract/risk-factors";
import { ServiceOfferings } from "@/components/cataract/service-offerings";
import { CataractProcedure } from "@/components/cataract/cataract-procedure";
import { CataractSymptoms } from "@/components/cataract/cataract-symptoms";
import { CataractAftercare } from "@/components/cataract/cataract-aftercare";
import { LensOptions } from "@/components/cataract/lens-options";
import { WorkingProcess } from "@/components/cataract/working-process";
import { CareBenefits } from "@/components/cataract/care-benefits";
import { AboutFaq } from "@/components/about/about-faq";

export const metadata: Metadata = {
  title: "Cataract Surgery | Nethradhama Super Speciality Eye Hospital",
  description:
    "Everything you need to know about cataract surgery at Nethradhama — symptoms, risk factors, procedures, lens options, aftercare and recovery.",
};

export default function CataractSurgeryPage() {
  return (
    <HomeInteractions>
      <ScrollReveal />
      <div className="overflow-clip">
        <Header />
        <main id="top">
          <CataractHero />
          <CataractIntro />
          <WhatIsSurgery />
          <RiskFactors />
          <ServiceOfferings />
          <CataractProcedure />
          <CataractSymptoms />
          <CataractAftercare />
          <LensOptions />
          <WorkingProcess />
          <CareBenefits />
          <AboutFaq />
        </main>
        <Footer />
      </div>
    </HomeInteractions>
  );
}
