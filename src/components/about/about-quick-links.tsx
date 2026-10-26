"use client";

import { useState } from "react";
import Image from "next/image";

const actions: {
  icon: string;
  iconBg: string;
  border: string;
  title: string;
  description: string;
  href: string;
}[] = [
  {
    icon: "/images/about/icon-medication.svg",
    iconBg: "bg-[#fff0e6]",
    border: "border-[#fff0e6]",
    title: "Book an Appointment",
    description: "Convenient Time & Branch",
    href: "/#appointment",
  },
  {
    icon: "/images/about/icon-doctor-outline.svg",
    iconBg: "bg-[#dfe8ef]",
    border: "border-[#e6f6f4]",
    title: "Meet Our Specialists",
    description: "Doctors Across Every Need",
    href: "#about-doctors",
  },
  {
    icon: "/images/about/icon-eye-heart.svg",
    iconBg: "bg-[#fff0e6]",
    border: "border-[#fff0e6]",
    title: "Find Eye Hospital Near You",
    description: "8 Hospitals Across Karnataka",
    href: "/#locations",
  },
];

export function AboutQuickLinks() {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  return (
    <div
      className="relative z-3 mx-auto -mt-18.5 mb-10 flex w-[min(1230px,calc(100%-48px))] gap-4.5 max-tablet:-mt-7 max-tablet:mb-7.5 max-tablet:w-[calc(100%-40px)] max-tablet:flex-col max-tablet:gap-3"
      onMouseLeave={() => setActiveCard(null)}
    >
      {actions.map(({ icon, iconBg, border, title, description, href }, index) => {
        const isActive = activeCard === index;
        return (
        <a
          key={title}
          href={href}
          onMouseEnter={() => setActiveCard(index)}
          onFocus={() => setActiveCard(index)}
          className={`group flex flex-1 items-center gap-6 rounded-2xl border px-6 py-7 transition-[transform,background-color,color,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1.5 max-wide:gap-4 max-narrow:p-5 ${isActive ? "border-navy bg-navy text-white shadow-[0_16px_32px_#00234530]" : `${border} bg-white shadow-[0_8px_18px_#092b4b18]`}`}
        >
          <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110 ${iconBg}`}>
            <Image src={icon} alt="" width={28} height={28} className="h-7 w-7" />
          </span>
          <span className="min-w-0 flex-1">
            <b className={`block text-[22px] leading-[1.2] transition-colors duration-300 max-wide:text-xl ${isActive ? "text-white" : "text-navy"}`}>
              {title}
            </b>
            <span className={`mt-1.5 block text-base leading-[1.4] transition-colors duration-300 max-wide:text-sm ${isActive ? "text-[#c8d8e6]" : "text-[#65748a]"}`}>
              {description}
            </span>
          </span>
          <i className={`grid h-8 w-8 shrink-0 place-items-center rounded-2xl text-base not-italic text-white transition-[transform,background-color] duration-300 group-hover:translate-x-1 ${isActive ? "bg-orange" : "bg-navy"}`}>
            →
          </i>
        </a>
        );
      })}
    </div>
  );
}
