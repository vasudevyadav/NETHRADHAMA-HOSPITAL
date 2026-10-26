import type { Metadata } from "next";
import { HomeInteractions } from "@/components/shared/interaction-provider";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { Header } from "@/components/sections/header";
import { Footer } from "@/components/sections/footer";
import { TreatmentsHero } from "@/components/treatments/treatments-hero";
import { AboutTreatments } from "@/components/treatments/about-treatments";
import { SpecialistServices } from "@/components/treatments/specialist-services";
import { WhyChooseTreatment } from "@/components/treatments/why-choose-treatment";
import { AboutFaq } from "@/components/about/about-faq";

export const metadata: Metadata = {
  title: "Eye Treatments | Nethradhama Super Speciality Eye Hospital",
  description:
    "Explore Nethradhama's specialist eye treatments — cataract, LASIK, retina, glaucoma, cornea, paediatric and more — from routine exams to advanced surgery.",
};

export default function TreatmentsPage() {
  return (
    <HomeInteractions>
      <ScrollReveal />
      <div className="overflow-clip">
        <Header />
        <main id="top">
          <TreatmentsHero />
          <AboutTreatments />
          <SpecialistServices />
          <WhyChooseTreatment />
          <AboutFaq />
        </main>
        <Footer />
      </div>
    </HomeInteractions>
  );
}
