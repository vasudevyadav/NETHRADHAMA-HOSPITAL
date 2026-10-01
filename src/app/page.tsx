import { HomeInteractions } from "@/components/shared/interaction-provider";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { QuickActions } from "@/components/sections/quick-actions";
import { Appointment } from "@/components/sections/appointment";
import { About } from "@/components/sections/about";
import { Treatments } from "@/components/sections/treatments";
import { Why } from "@/components/sections/why";
import { Doctors } from "@/components/sections/doctors";
import { Locations } from "@/components/sections/locations";
import { Testimonials } from "@/components/sections/testimonials";
import { Emergency } from "@/components/sections/emergency";
import { Insights } from "@/components/sections/insights";
import { AppPromo } from "@/components/sections/app-promo";
import { Faq } from "@/components/sections/faq";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <HomeInteractions>
      <ScrollReveal />
      <div className="overflow-clip">
        <Header />
        <main id="top">
          <Hero />
          <QuickActions />
          <Appointment />
          <About />
          <Treatments />
          <Why />
          <Doctors />
          <Locations />
          <Testimonials />
          <Emergency />
          <Insights />
          <AppPromo />
          <Faq />
        </main>
        <Footer />
      </div>
    </HomeInteractions>
  );
}
