import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AboutFaq } from "@/components/about/about-faq";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { HomeInteractions } from "@/components/shared/interaction-provider";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

const treatments = {
  "lasik-smile": {
    title: "LASIK & SMILE",
    intro: "Advanced laser vision correction planned around your eyes, prescription and lifestyle.",
    points: ["Detailed corneal assessment", "Personalised procedure selection", "Guided recovery and follow-up"],
  },
  retina: {
    title: "Retina Care",
    intro: "Specialist diagnosis and treatment for retinal conditions using advanced imaging and clinical care.",
    points: ["Comprehensive retinal evaluation", "Diabetic eye care", "Medical and surgical retina support"],
  },
  glaucoma: {
    title: "Glaucoma Care",
    intro: "Early screening, monitoring and treatment designed to protect your vision for the long term.",
    points: ["Eye-pressure assessment", "Optic nerve evaluation", "Personalised treatment planning"],
  },
  cornea: {
    title: "Cornea Care",
    intro: "Expert care for corneal disease, infection, injury and conditions affecting the eye surface.",
    points: ["Corneal diagnostics", "Medical and surgical care", "Transplant counselling and follow-up"],
  },
  "childrens-eye-care": {
    title: "Children's Eye Care",
    intro: "Gentle, age-appropriate eye care for children, from routine checks to specialist treatment.",
    points: ["Child-friendly eye examinations", "Vision development assessment", "Myopia and squint management"],
  },
  "prk-eye-surgery": {
    title: "PRK Eye Surgery",
    intro: "A surface-based laser vision correction option supported by detailed eligibility testing.",
    points: ["Thorough suitability assessment", "Customised laser planning", "Structured recovery support"],
  },
  "myopia-treatment": {
    title: "Myopia Treatment",
    intro: "Personalised options to correct and manage short-sightedness for clearer everyday vision.",
    points: ["Accurate vision assessment", "Age-appropriate treatment options", "Ongoing progression monitoring"],
  },
  "squint-eyes": {
    title: "Squint Eye Treatment",
    intro: "Specialist evaluation and treatment to improve eye alignment, coordination and visual comfort.",
    points: ["Alignment and movement assessment", "Child and adult treatment options", "Surgical and non-surgical care"],
  },
  "mics-cataract-surgery": {
    title: "MICS Cataract Surgery",
    intro: "Micro-incision cataract surgery focused on precision, comfort and a supported recovery.",
    points: ["Advanced cataract evaluation", "Personalised lens counselling", "Post-surgery follow-up"],
  },
  "laser-vision-correction": {
    title: "Laser Vision Correction",
    intro: "Modern vision-correction procedures selected through careful clinical assessment.",
    points: ["Comprehensive eligibility testing", "Procedure comparison and counselling", "Dedicated aftercare"],
  },
  "implantable-contact-lens": {
    title: "Implantable Contact Lens",
    intro: "An implantable vision-correction option for suitable patients seeking freedom from glasses.",
    points: ["Detailed eye measurements", "Lens selection and counselling", "Specialist surgery and reviews"],
  },
} as const;

type TreatmentSlug = keyof typeof treatments;

function isTreatmentSlug(slug: string): slug is TreatmentSlug {
  return slug in treatments;
}

export function generateStaticParams() {
  return Object.keys(treatments).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!isTreatmentSlug(slug)) return {};
  const treatment = treatments[slug];
  return {
    title: `${treatment.title} | Nethradhama Eye Hospital`,
    description: treatment.intro,
  };
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isTreatmentSlug(slug)) notFound();
  const treatment = treatments[slug];

  return (
    <HomeInteractions>
      <ScrollReveal />
      <div className="overflow-clip">
        <Header />
        <main id="top">
          <section className="relative min-h-[570px] bg-navy text-white max-tablet:min-h-0">
            <Image
              src="/images/treatments/why-choose-doctor-patient.jpg"
              alt="Eye specialist examining a patient"
              fill
              priority
              className="object-cover object-center opacity-45"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#062344_0%,#062344e8_43%,#06234430_100%)] max-tablet:bg-[#062344d9]" />
            <div className="relative mx-auto flex min-h-[570px] max-w-300 flex-col items-start justify-center px-[var(--page-gutter)] py-20 max-tablet:min-h-[480px]">
              <Link href="/treatments#specialist-services" className="mb-7 text-sm font-bold uppercase tracking-[0.14em] text-orange">
                ← All Treatments
              </Link>
              <p className="mb-3 font-bold uppercase tracking-[0.15em] text-orange">Specialist Eye Care</p>
              <h1 className="max-w-180 text-[clamp(38px,5vw,66px)] leading-[1.05]">{treatment.title}</h1>
              <p className="mt-6 max-w-160 text-[clamp(16px,1.5vw,19px)] leading-[1.7] text-[#d5e0ea]">{treatment.intro}</p>
              <Link href="/#appointment" className="mt-8 inline-flex rounded-full bg-orange px-7 py-4 font-bold text-white transition-transform [@media(hover:hover)]:hover:-translate-y-0.5">
                Book Appointment →
              </Link>
            </div>
          </section>

          <section className="bg-ice px-[var(--page-gutter)] py-20 max-narrow:py-12">
            <div className="mx-auto grid max-w-300 grid-cols-[0.9fr_1.1fr] gap-16 max-tablet:grid-cols-1 max-tablet:gap-8">
              <div>
                <p className="mb-3 font-bold uppercase tracking-[0.14em] text-orange">Treatment Overview</p>
                <h2 className="text-[clamp(30px,4vw,46px)] leading-[1.12] text-navy">Specialist care, planned around you.</h2>
              </div>
              <div className="rounded-[22px] bg-white p-8 shadow-[0_14px_40px_#0623440d] max-narrow:p-6">
                <p className="mb-7 text-lg leading-[1.7] text-[#526176]">{treatment.intro} Your specialist will explain your assessment, suitable options and expected recovery before treatment.</p>
                <ul className="grid gap-4">
                  {treatment.points.map((point) => (
                    <li key={point} className="flex items-center gap-3 font-semibold text-navy">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-orange text-sm text-white">✓</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
          <AboutFaq />
        </main>
        <Footer />
      </div>
    </HomeInteractions>
  );
}
