import { HomeInteractions } from "@/components/shared/interaction-provider";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Appointment } from "@/components/sections/appointment";
import { Treatments } from "@/components/sections/treatments";
import { About } from "@/components/sections/about";
import { Numbers } from "@/components/sections/numbers";
import { Institution } from "@/components/sections/institution";
import { Technology } from "@/components/sections/technology";
import { Doctors } from "@/components/sections/doctors";
import { Insights } from "@/components/sections/insights";
import { PatientStories } from "@/components/sections/patient-stories";
import { Locations } from "@/components/sections/locations";
import { Faq } from "@/components/sections/faq";
import { Consultation } from "@/components/sections/consultation";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <HomeInteractions>
      <ScrollReveal />
      <div className="overflow-clip">
        <Header />
        <main id="top" className="px-6 max-tablet:px-5 max-narrow:px-3 [&_h1]:font-normal [&_h2]:font-normal [&_h3]:font-medium max-narrow:[&_h2]:w-full max-narrow:[&_h2]:text-center max-narrow:[&_h2]:text-[clamp(26px,7vw,34px)] max-narrow:[&_h2]:leading-[1.12]">
          <Hero />
          <Appointment />
          <Treatments />
          <About />
          <Numbers />
          <Institution />
          <Technology />
          <Doctors />
          <Insights />
          <PatientStories />
          <Locations />
          <Faq />
          <Consultation />
        </main>
        <Footer />
      </div>
    </HomeInteractions>
  );
}
