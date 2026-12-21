"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { BookingLink } from "@/components/shared/interaction-provider";

const fanPositions = [
  "z-8 rotate-[-20deg] -translate-x-[clamp(96px,32.8vw,476px)] translate-y-[clamp(52px,7.05vw,94px)] brightness-85",
  "z-9 rotate-[-12deg] -translate-x-[clamp(48px,16.4vw,238px)] translate-y-[clamp(8px,1.125vw,15px)] brightness-85",
  "z-10 rotate-[-3.5deg]",
  "z-9 rotate-4 translate-x-[clamp(48px,16.4vw,238px)] translate-y-[clamp(13px,1.725vw,23px)] brightness-85",
  "z-8 rotate-13 translate-x-[clamp(96px,32.8vw,476px)] translate-y-[clamp(45px,6.15vw,82px)] brightness-85",
];

const cards: { tag: string; image: string; conditions: string; treatment: string }[] = [
  { tag: "General Eye Care", image: "/images/supplied/vision-test.jpg", conditions: "Eye Checkup, Blurry Vision, Red Eyes, Eye Infection, Eye Allergy, Computer Vision Syndrome, Eye Pain, Low Vision Rehabilitation", treatment: "General Eye Care" },
  { tag: "Cataract", image: "/images/supplied/eye-examination.jpg", conditions: "Cataract Surgery, Lens / IOL Options, Laser Cataract Surgery", treatment: "Cataract" },
  { tag: "LASIK & Refractive Surgery", image: "/images/home/treat-lasik.jpg", conditions: "Procedures: LASIK, SMILE / SMILE Pro, ICL, PRK. Conditions: Myopia, Astigmatism", treatment: "LASIK & Refractive Surgery" },
  { tag: "Retina & Uvea", image: "/images/supplied/eye-scan.jpg", conditions: "Diabetic Retinopathy, Floaters, Eye Injections, Retinal Laser, Macular Degeneration, Retinal Detachment, Vitrectomy, Uveitis", treatment: "Retina & Uvea" },
  { tag: "Cornea & Dry Eye", image: "/images/home/treat-cornea.jpg", conditions: "Dry Eye Clinic, Corneal Ulcer, Keratoconus, Advanced Dry Eye Therapies (IPL / LipiFlow), Specialty Contact Lenses (Scleral), Corneal Transplant", treatment: "Cornea & Dry Eye" },
  { tag: "Children's Eye Care & Squint", image: "/images/supplied/brown-eye.jpg", conditions: "Paediatric Eye Checkup, Myopia Control, Squint, Lazy Eye, Paediatric Cataract", treatment: "Children's Eye Care & Squint" },
  { tag: "Glaucoma", image: "/images/home/hero-eye.jpg", conditions: "Glaucoma Diagnosis & Care, Glaucoma Symptoms, Glaucoma Surgery", treatment: "Glaucoma" },
  { tag: "Eyelid, Orbit & Aesthetics", image: "/images/supplied/diagnostic-equipment.jpg", conditions: "Oculoplasty: Watering Eyes, Droopy Eyelids, Eyelid Surgery, Orbital Tumours, Custom Ocular Prosthetics. Aesthetic Clinic: Botox & Fillers", treatment: "Eyelid, Orbit & Aesthetics" },
  { tag: "Neuro-Ophthalmology", image: "/images/home/treat-retina.jpg", conditions: "Double Vision, Vision Loss, Optic Nerve Disorders, Eye Stroke", treatment: "Neuro-Ophthalmology" },
];

export function Treatments() {
  const [slide, setSlide] = useState({ active: 2, direction: 0 });
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  function move(direction: number) {
    setSlide(({ active }) => ({
      active: (active + direction + cards.length) % cards.length,
      direction,
    }));
  }

  useEffect(() => {
    if (paused || hovered || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => move(1), 4200);
    return () => window.clearTimeout(timer);
  }, [slide, paused, hovered]);
  return (
    <section className="relative mt-10 min-h-[850px] overflow-hidden rounded-[40px] bg-[#f1f5fb] px-8 pb-0 pt-20 text-center scroll-mt-6 max-tablet:min-h-[720px] max-tablet:px-5 max-[767px]:min-h-0 max-[767px]:rounded-[32px] max-[767px]:pb-8 max-[767px]:pt-14" id="treatments">
      <h2 className="mx-auto max-w-[680px] [font-family:Arial,sans-serif] text-[clamp(30px,3.9vw,56px)] font-semibold leading-[1.08] tracking-[-.04em] text-[#233981]">
        From Routine Check-Ups
        <br />
        To Complex Eye Surgery
      </h2>
      <div className="relative mt-8 flex items-center justify-center gap-2">
        <button
          type="button"
          aria-label="Previous"
          onClick={() => move(-1)}
          className="grid h-8 w-11 place-items-center rounded-full bg-white text-navy transition-transform hover:-translate-y-0.5"
        >
          <ArrowLeftIcon className="size-4 stroke-[2]" />
        </button>
        <button
          type="button"
          aria-label="Next"
          onClick={() => move(1)}
          className="grid h-8 w-11 place-items-center rounded-full bg-orange text-white transition-transform hover:-translate-y-0.5"
        >
          <ArrowRightIcon className="size-4 stroke-[2]" />
        </button>
        <button type="button" onClick={() => setPaused(!paused)} className="sr-only focus:not-sr-only focus:absolute focus:top-full focus:mt-2 focus:rounded-full focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:text-navy">
          {paused ? "Resume autoplay" : "Pause autoplay"}
        </button>
      </div>
      <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocus={() => setHovered(true)} onBlur={() => setHovered(false)} className="relative mx-auto mt-[92px] flex h-[500px] max-w-[1200px] items-start justify-center max-tablet:mt-16 max-[767px]:mt-8 max-[767px]:h-[clamp(300px,95vw,520px)]">
        {cards.map((card, index) => {
          const offset = (index - slide.active + cards.length + 2) % cards.length - 2;
          const isActive = offset === 0;
          const isHidden = Math.abs(offset) > 2;
          const entering = slide.direction !== 0 && offset === slide.direction * 2;
          return (
            <BookingLink
              key={card.tag}
              treatment={card.treatment}
              className={`absolute block h-[342px] w-[300px] overflow-hidden rounded-[32px] duration-500 max-tablet:h-[300px] max-tablet:w-[260px] max-[767px]:h-full max-[767px]:w-full max-[767px]:rounded-[24px] max-[767px]:rotate-none ${isHidden ? "pointer-events-none invisible z-0 opacity-0" : fanPositions[offset + 2]} ${entering ? "transition-none motion-safe:animate-[treatment-card-rise_550ms_ease-out_both]" : "transition-[translate,rotate,filter]"} ${isActive ? "max-[767px]:motion-safe:animate-[treatment-card-rise_550ms_ease-out_both]" : "max-[767px]:hidden"}`}
            >
              <article className="contents" title={card.conditions}>
                <Image src={card.image} alt="" fill className="object-cover" sizes="(max-width: 767px) 92vw, (max-width: 899px) 260px, 300px" />
                <span aria-hidden="true" className="absolute inset-0 bg-[#112744]/15" />
                <span className={`absolute top-4 inline-flex items-center rounded-[16px] border border-white/40 bg-white/20 px-3.5 py-2.5 text-[15px] font-normal text-white backdrop-blur-md max-w-[calc(100%-5rem)] text-left max-[767px]:text-xs ${offset > 0 ? "right-4" : "left-4"}`}>
                  {card.tag}
                </span>
                {isActive && (
                  <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white text-navy shadow-[0_8px_18px_#10233b24]"><ArrowUpRightIcon className="h-5 w-5 stroke-[1.8]" /></span>
                )}
              </article>
            </BookingLink>
          );
        })}
      </div>
    </section>
  );
}
