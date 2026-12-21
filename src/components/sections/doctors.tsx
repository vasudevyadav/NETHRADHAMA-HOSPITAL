"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { InfoButton, BookingLink } from "@/components/shared/interaction-provider";

type Doctor = { name: string; role: string; image?: string; treatment: string };

const chairman: Doctor = {
  name: "Prof. Dr. Sri Ganesh",
  role: "Chairman & MD · Phaco & Refractive Consultant",
  image: "/images/about/chairman-portrait.webp",
  treatment: "Cataract",
};

const left: Doctor[] = [
  chairman,
  { name: "Dr. Suman Shree Ramaswamy", role: "CEO & Director · Head of Anaesthesiology", image: "/images/doctor-suman.webp", treatment: "I am not sure" },
  { name: "Dr. Supriya Sriganesh", role: "Executive Director · Phaco & Refractive Surgeon", image: "/reference/assets/doctors/supriya.jpg", treatment: "LASIK & Refractive Surgery" },
];
const right: Doctor[] = [
  { name: "Dr. Savitha Arun", role: "Director · Medical Superintendent & Quality Assurance Coordinator", treatment: "I am not sure" },
  { name: "Dr. Sushmitha Sriganesh", role: "Shraddha Eye Bank · Executive Director | Cornea, Phaco & Refractive Surgeon", image: "/reference/assets/doctors/sushmitha.jpg", treatment: "Cornea & Dry Eye" },
  { name: "Dr. Namita C. Anagol", role: "Consultant · General Ophthalmology & Uvea Consultant", image: "/reference/assets/doctors/namita.jpg", treatment: "Retina & Uvea" },
];

function initials(name: string) {
  return name.replace(/^(Prof\.\s*)?Dr\.\s*/, "").split(/\s+/).filter((part) => /^[A-Z]/.test(part)).slice(0, 2).map((part) => part[0]).join("");
}

function DoctorRow({ doctor, align, selected, onSelect }: { doctor: Doctor; align: "left" | "right"; selected: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      aria-label={doctor.name}
      aria-pressed={selected}
      aria-controls="featured-doctor"
      onClick={onSelect}
      className={`group/doc flex items-center gap-3.5 rounded-2xl p-2.5 text-left outline-none transition-colors duration-300 hover:bg-[#f3f6fb] focus-visible:ring-2 focus-visible:ring-[#243675] aria-pressed:bg-[#eef3fb] max-narrow:shrink-0 max-narrow:rounded-full max-narrow:p-1 ${align === "left" ? "tablet:flex-row-reverse tablet:text-right" : ""}`}
    >
      <span className="relative size-14 shrink-0 overflow-hidden rounded-full ring-2 ring-transparent ring-offset-2 ring-offset-[#eef3fb] transition-[box-shadow] duration-300 group-aria-pressed/doc:ring-orange max-narrow:size-11">
        {doctor.image ? (
          <Image src={doctor.image} alt="" fill unoptimized className="object-cover" sizes="56px" />
        ) : (
          <span className="grid size-full place-items-center bg-[#e7edf6] text-[15px] font-semibold text-[#243675]" aria-hidden="true">{initials(doctor.name)}</span>
        )}
      </span>
      <span className="max-narrow:hidden">
        <b className="block text-[clamp(16px,1.3vw,20px)] font-medium leading-[1.2] tracking-[-.02em] text-[#243675] transition-colors duration-300 group-aria-pressed/doc:text-orange">{doctor.name}</b>
        <small className="mt-1.5 block text-[14px] leading-[1.35]">{doctor.role}</small>
      </span>
    </button>
  );
}

export function Doctors() {
  const [featured, setFeatured] = useState(chairman);
  const featuredCard = useRef<HTMLElement>(null);

  function selectDoctor(doctor: Doctor) {
    setFeatured(doctor);
    if (matchMedia("(width < 900px)").matches) {
      featuredCard.current?.scrollIntoView({ block: "nearest" });
    }
  }

  return (
    <section className="mt-4 rounded-[40px] bg-white px-[5.1%] py-[clamp(42px,5.7vw,88px)] font-[system-ui,sans-serif] text-[#505c73] scroll-mt-6 text-center max-narrow:rounded-[28px]" id="doctors">
      <h2 className="text-[clamp(32px,3.9vw,56px)] font-medium! leading-[1.08] tracking-[-.035em] text-[#243675]">Experts for All Your Eye Concerns,<br />Under One Roof!</h2>

      <div className="mx-auto mt-14 grid max-w-[1248px] grid-cols-[minmax(0,1fr)_35%_minmax(0,1fr)] items-center gap-[clamp(16px,2.6vw,40px)] max-tablet:mt-8 text-left max-tablet:grid-cols-1 max-tablet:max-w-[420px]">
        <div className="grid gap-7 tablet:justify-items-end max-tablet:order-2 max-narrow:hidden">
          {left.map((doctor) => <DoctorRow doctor={doctor} selected={featured.name === doctor.name} onSelect={() => selectDoctor(doctor)} align="left" key={doctor.name} />)}
        </div>
        <article ref={featuredCard} id="featured-doctor" aria-live="polite" className="relative mx-auto aspect-[22/27] w-full max-w-[440px] overflow-hidden rounded-[32px] max-tablet:order-1">
          {featured.image ? (
            <Image src={featured.image} alt={featured.name} fill className="object-cover" sizes="(max-width: 899px) 90vw, 32vw" />
          ) : (
            <span className="absolute inset-0 grid place-items-center bg-linear-to-b from-[#e7edf6] to-[#c9d6e8] pb-24 text-[clamp(64px,7vw,110px)] font-medium text-[#243675]" aria-hidden="true">{initials(featured.name)}</span>
          )}
          <InfoButton
            className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 rounded-[24px] border border-white/20 bg-[#243b57a6] py-3.5 pl-5 pr-3.5 text-left text-white backdrop-blur-md max-narrow:pl-3"
            title={featured.name}
            content={<><p>{featured.role}</p><BookingLink className="inline-flex items-center gap-2 rounded-full bg-orange px-5 py-2.5 text-sm font-bold text-white" doctor={featured.name} treatment={featured.treatment}>Enquire about an appointment →</BookingLink></>}
          >
            <span>
              <b className="block text-[clamp(16px,1.3vw,20px)] font-medium leading-[1.2] tracking-[-.02em]">{featured.name}</b>
              <small className="mt-1.5 block text-[clamp(12px,1vw,14px)] leading-[1.35] text-[#e1e9f3]">{featured.role}</small>
            </span>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-navy"><ArrowUpRightIcon aria-hidden="true" className="size-4 stroke-2" /></span>
          </InfoButton>
        </article>
        <div data-no-scroll-reveal className="order-2 hidden min-w-0 items-center gap-2 overflow-x-auto p-1.5 max-narrow:flex" role="group" aria-label="Choose a doctor">
          {[...left, ...right].map((doctor) => (
            <DoctorRow key={doctor.name} doctor={doctor} align="right" selected={featured.name === doctor.name} onSelect={() => selectDoctor(doctor)} />
          ))}
        </div>
        <div className="grid gap-7 max-tablet:order-3 max-narrow:hidden">
          {right.map((doctor) => <DoctorRow doctor={doctor} selected={featured.name === doctor.name} onSelect={() => selectDoctor(doctor)} align="right" key={doctor.name} />)}
        </div>
      </div>

      <BookingLink className="mt-14 inline-flex items-center gap-3 rounded-full bg-[#233981] py-1.5 pl-5 pr-1.5 text-sm font-medium text-white max-tablet:mt-8" treatment="I am not sure">
        Find a doctor
        <span className="grid size-8 place-items-center rounded-full bg-white text-navy"><ArrowUpRightIcon aria-hidden="true" className="size-4 stroke-2" /></span>
      </BookingLink>
    </section>
  );
}
