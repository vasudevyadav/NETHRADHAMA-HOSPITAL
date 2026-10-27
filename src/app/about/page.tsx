import type { Metadata } from "next";
import { HomeInteractions } from "@/components/shared/interaction-provider";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { Header } from "@/components/sections/header";
import { Footer } from "@/components/sections/footer";
import { AboutHero } from "@/components/about/about-hero";
import { AboutQuickLinks } from "@/components/about/about-quick-links";
import { AboutIntro } from "@/components/about/about-intro";
import { ChairmanMessage } from "@/components/about/chairman-message";
import { CorePurpose } from "@/components/about/core-purpose";
import { Milestones } from "@/components/about/milestones";
import { AboutDoctors } from "@/components/about/about-doctors";
import { Awards } from "@/components/about/awards";
import { Technology } from "@/components/about/technology";
import { StatsBar } from "@/components/about/stats-bar";
import { Outreach } from "@/components/about/outreach";
import { AboutFaq } from "@/components/about/about-faq";
import { AboutCta } from "@/components/about/about-cta";

export const metadata: Metadata = {
  title: "About Nethradhama | 31+ Years of Specialist Eye Care",
  description:
    "Nethradhama is a super speciality eye hospital serving Karnataka since 1994 — our story, leadership, milestones, specialists and awards.",
};
  
export default function AboutPage() {
  return (
    <HomeInteractions>
      <ScrollReveal />
      <div className="overflow-clip">
        <Header />
        <main id="top">
          <AboutHero />
          <AboutQuickLinks />
          <AboutIntro />
          <ChairmanMessage />
          <CorePurpose />
          <Milestones />
          <AboutDoctors />
          <Awards />
          <Technology />
          <StatsBar />
          <Outreach />
          <AboutFaq />
          <AboutCta />
        </main>
        <Footer />
      </div>
    </HomeInteractions>
  );
}
