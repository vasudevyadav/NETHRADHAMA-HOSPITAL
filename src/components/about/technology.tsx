"use client";

import { useState } from "react";
import Image from "next/image";
import { Eyebrow } from "@/components/shared/eyebrow";
import { ContactButton } from "@/components/shared/interaction-provider";
import { arrowButtonClass } from "@/components/shared/arrow-button";

const equipment = [
  {
    icon: "/images/about/icon-settings.svg",
    name: "Centra 700",
    image: "/images/about/tech-centra700.webp",
  },
  {
    icon: "/images/about/icon-monitor.svg",
    name: "Alcon Centurion",
    image: "/images/about/tech-alcon-centurion.webp",
  },
  {
    icon: "/images/about/icon-zap.svg",
    name: "LensAR Laser",
    image: "/images/about/tech-lensar-laser.webp",
  },
];

export function Technology() {
  const [activeEquipment, setActiveEquipment] = useState(0);

  return (
    <section id="eye-care-technology" className="bg-navy px-[var(--page-gutter)] py-16 text-white max-tablet:py-14 max-narrow:py-10">
      <div className="grid w-full grid-cols-[.55fr_1.45fr] items-center gap-12 max-tablet:grid-cols-1 max-tablet:gap-10">
        <div className="min-w-0">
          <Eyebrow className="text-orange!">Eye Care Technology</Eyebrow>
          <h2 className="mb-5 text-[clamp(23px,3vw,40px)] leading-[1.2] text-white">
            Cutting-Edge Tech for{" "}
            <span className="text-orange">Better Eye Health</span>
          </h2>
          <p className="mb-8 text-base leading-[1.7] text-[#c4d2df]">
            We invest in the world&apos;s most advanced ophthalmic equipment to
            deliver precise, safe, and effective treatments for every patient.
          </p>
          <ContactButton
            className={arrowButtonClass(false)}
            title="Nethradhama eye care technology"
          >
            Explore Our Technology →
          </ContactButton>
        </div>
        <div
          data-auto-slide
          className="technology-slider grid h-136 gap-3 transition-[grid-template-columns] duration-700 ease-[cubic-bezier(.22,1,.36,1)] max-narrow:-mx-[var(--page-gutter)] max-narrow:h-auto max-narrow:overflow-x-auto max-narrow:px-[var(--page-gutter)] max-narrow:pb-2 max-narrow:[scrollbar-width:none] max-narrow:[&::-webkit-scrollbar]:hidden"
          style={{
            gridTemplateColumns: equipment
              .map((_, index) =>
                index === activeEquipment ? "1.55fr" : ".725fr",
              )
              .join(" "),
          }}
          onMouseLeave={() => setActiveEquipment(0)}
        >
          {equipment.map(({ icon, name, image }, index) => (
            <article
              key={name}
              tabIndex={0}
              onMouseEnter={() => setActiveEquipment(index)}
              onFocus={() => setActiveEquipment(index)}
              className={`group relative h-full snap-center overflow-hidden rounded-2xl bg-[#1b4d5c] transition-[transform,box-shadow,filter] duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_22px_42px_#00000040] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-orange max-narrow:h-56 ${activeEquipment === index ? "brightness-100" : "brightness-80"}`}
            >
              <Image
                src={image}
                alt={name}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                sizes="(max-width: 620px) 100vw, 280px"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,#0a283c26_0%,#0a283cbf_100%)]" />
              <span className="absolute top-4 left-4 grid h-11 w-11 place-items-center rounded-[10px] bg-white/80 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                <Image src={icon} alt="" width={22} height={22} />
              </span>
              <b
                className={`absolute bottom-4 left-4 whitespace-nowrap text-white transition-[font-size,transform] duration-500 max-narrow:translate-x-0 max-narrow:text-xl ${activeEquipment === index ? "translate-x-1 text-2xl" : "text-lg"}`}
              >
                {name}
              </b>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
