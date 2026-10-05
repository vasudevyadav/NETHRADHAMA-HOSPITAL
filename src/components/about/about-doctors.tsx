"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Eyebrow } from "@/components/shared/eyebrow";
import { CountUp } from "@/components/shared/count-up";
import { arrowButtonClass } from "@/components/shared/arrow-button";
import {
  InfoButton,
  BookingLink,
  DetailDirectory,
  DetailArticle,
  useInteractions,
} from "@/components/shared/interaction-provider";

const doctors = [
  {
    name: "Prof. Dr. Sri Ganesh",
    role: "Chairman & Managing Director, Phaco & Refractive Consultant",
    image: "/images/doctor-ganesh.webp",
    concern: "Cataract",
  },
  {
    name: "Dr. Suman Shree Ramaswamy",
    role: "CEO & Director, HOD Anaesthesiology",
    image: "/images/doctor-suman.webp",
    concern: "I am not sure",
  },
  {
    name: "Dr. Supriya Sriganesh",
    role: "Executive Director, Phaco & Refractive Surgeon",
    image: "/images/doctor-supriya.webp",
    concern: "LASIK & Refractive Surgery",
  },
];

const stats: [number, string, string, string][] = [
  [
    10,
    "+",
    "Years of experience",
    "We have been working since 2012, improving the quality of services every day.",
  ],
  [
    95,
    "%",
    "Satisfied patients",
    "According to internal surveys over the past year.",
  ],
  [
    20,
    "+",
    "Specialist Doctors",
    "Dedicated specialists across all major eye care disciplines.",
  ],
];

function DoctorDetails({ doctor }: { doctor: (typeof doctors)[number] }) {
  return (
    <>
      <p>{doctor.role}</p>
      <p>
        Choose your preferred branch and consultation type to enquire about
        an appointment with {doctor.name}.
      </p>
      <BookingLink
        className={arrowButtonClass(false, true)}
        doctor={doctor.name}
        treatment={doctor.concern}
      >
        Enquire about an appointment →
      </BookingLink>
    </>
  );
}

function TeamButton() {
  return (
    <InfoButton
      className={`${arrowButtonClass(false)} shrink-0 whitespace-nowrap`}
      title="Meet the specialists"
      content={
        <DetailDirectory>
          {doctors.map((doctor) => (
            <DetailArticle title={doctor.name} key={doctor.name}>
              <DoctorDetails doctor={doctor} />
            </DetailArticle>
          ))}
        </DetailDirectory>
      }
    >
      View All Team
    </InfoButton>
  );
}

function DoctorCard({
  doctor,
  variant,
}: {
  doctor: (typeof doctors)[number];
  variant: "light" | "dark";
}) {
  const { open } = useInteractions();
  return (
    <article className="group relative h-70 min-w-0 basis-[calc((100%-32px)/3)] shrink-0 snap-start overflow-hidden rounded-2xl border-4 border-white bg-[#e8e8e8] shadow-[0_0_25px_#00000026] transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_18px_36px_#0023452e] max-wide:w-55 max-wide:basis-auto max-narrow:w-full">
      <Image
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        src={doctor.image}
        alt={doctor.name}
        width={220}
        height={280}
        sizes="220px"
      />
      <div
        className={`absolute inset-x-1.5 top-47.5 rounded-[10px] px-3 py-2.5 ${
          variant === "dark"
            ? "bottom-1.5 flex flex-col gap-1.5 border border-white/20 bg-navy"
            : "bg-white/93 shadow-[0_6px_16px_#00000014]"
        }`}
      >
        <b
          className={`block text-[13px] leading-none ${variant === "dark" ? "text-white" : "text-[#1a1a1a]"}`}
        >
          {doctor.name.toUpperCase()}
        </b>
        <span
          className={`mt-1 block text-[11px] leading-[1.3] ${variant === "dark" ? "text-white/80" : "text-[#6b7280]"}`}
        >
          {doctor.role}
        </span>
        {variant === "dark" && (
          <button
            type="button"
            className="mt-1.5 inline-flex w-fit items-center gap-1.5 rounded-full bg-orange px-3 py-1.25 text-xs text-white"
            onClick={() =>
              open({ title: doctor.name, content: <DoctorDetails doctor={doctor} /> })
            }
          >
            View Profile <span aria-hidden="true">→</span>
          </button>
        )}
      </div>
    </article>
  );
}

export function AboutDoctors() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeDoctor, setActiveDoctor] = useState(0);

  function moveSlider(direction: -1 | 1) {
    const next = Math.min(
      doctors.length - 1,
      Math.max(0, activeDoctor + direction),
    );
    setActiveDoctor(next);
    const slider = sliderRef.current;
    const card = slider?.children.item(next) as HTMLElement | null;
    if (slider && card) {
      slider.scrollTo({ left: card.offsetLeft - slider.offsetLeft, behavior: "smooth" });
    }
  }

  return (
    <section
      className="bg-cream/70 px-[var(--page-gutter)] py-12 scroll-mt-6 max-narrow:py-12"
      id="about-doctors"
    >
      <div className="grid w-full grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] items-stretch gap-10 max-wide:gap-7 max-tablet:grid-cols-1">
        <div className="relative z-0 aspect-[.78] min-w-0 overflow-hidden rounded-[25px] bg-navy max-tablet:aspect-[16/10]">
          <Image
            className="h-full w-full object-cover"
            src="/images/about/doctors-corridor.webp"
            alt="Three Nethradhama specialists standing in a hospital corridor"
            fill
            sizes="(max-width: 900px) 100vw, 35vw"
          />
          <span className="absolute bottom-[18%] left-[5%] rounded-xl bg-white/87 px-4 py-2.5 text-sm font-bold text-navy shadow-[0_4px_16px_#00000021]">
            Modern Equipment
          </span>
          <span className="absolute top-[61%] right-[5%] rounded-xl bg-white/87 px-4 py-2.5 text-sm font-bold text-navy shadow-[0_4px_16px_#00000021]">
            Certified Clinic
          </span>
        </div>

        <div className="relative z-1 min-w-0 overflow-hidden">
          <div className="flex items-start justify-between gap-6 max-narrow:flex-col">
            <div className="min-w-0">
              <Eyebrow>Meet the specialists</Eyebrow>
              <h2 className="mb-4 text-[clamp(23px,3vw,38px)] leading-[1.2] text-navy">
                <span className="text-orange">Find Expertise</span> For Your
                Specific Eye Concern.
              </h2>
            </div>
            <TeamButton />
          </div>
          <p className="mb-8 max-w-150 text-base leading-[1.6] text-[#555c62]">
            Get personalized eye care plans from our experienced
            ophthalmologists with ongoing support from our specialist team to
            protect and restore your vision.
          </p>

          <div className="mb-8 flex gap-10 max-wide:gap-6 max-narrow:flex-col max-narrow:gap-6">
            {stats.map(([value, suffix, label, copy]) => (
              <div key={label} className="min-w-0">
                <strong
                  className={`block text-[42px] leading-none ${label === "Satisfied patients" ? "text-orange" : "text-navy"}`}
                >
                  <CountUp value={value} suffix={suffix} />
                </strong>
                <b className="mt-1.5 block text-[15px] text-navy">{label}</b>
                <p className="mt-1 max-w-45 text-[13px] leading-[1.5] text-[#6b7280]">
                  {copy}
                </p>
              </div>
            ))}
          </div>

          <div
            ref={sliderRef}
            className="flex snap-x snap-mandatory items-end gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-narrow:flex-col max-narrow:items-stretch"
            onScroll={(event) => {
              const slider = event.currentTarget;
              const cards = Array.from(slider.children) as HTMLElement[];
              const next = cards.reduce((closest, card, index) => {
                const currentDistance = Math.abs(
                  card.offsetLeft - slider.offsetLeft - slider.scrollLeft,
                );
                const closestDistance = Math.abs(
                  cards[closest].offsetLeft -
                    slider.offsetLeft -
                    slider.scrollLeft,
                );
                return currentDistance < closestDistance ? index : closest;
              }, 0);
              setActiveDoctor(next);
            }}
          >
            <DoctorCard doctor={doctors[0]} variant="light" />
            <DoctorCard doctor={doctors[1]} variant="light" />
            <DoctorCard doctor={doctors[2]} variant="dark" />
          </div>

          <div className="mt-8 flex items-center gap-4 max-narrow:hidden">
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-[#b8b8b8]">
              <span
                className="block h-full rounded-full bg-navy transition-[width] duration-500 ease-out"
                style={{ width: `${((activeDoctor + 1) / doctors.length) * 100}%` }}
              />
            </div>
            <button
              type="button"
              aria-label="Previous specialist"
              disabled={activeDoctor === 0}
              onClick={() => moveSlider(-1)}
              className="grid h-10 w-10 place-items-center rounded-full border border-navy text-lg text-navy transition-[transform,background-color,color,opacity] duration-300 hover:-translate-x-1 hover:bg-navy hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:translate-x-0 disabled:hover:bg-transparent disabled:hover:text-navy"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next specialist"
              disabled={activeDoctor === doctors.length - 1}
              onClick={() => moveSlider(1)}
              className="grid h-10 w-10 place-items-center rounded-full border border-navy text-lg text-navy transition-[transform,background-color,color,opacity] duration-300 hover:translate-x-1 hover:bg-navy hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:translate-x-0 disabled:hover:bg-transparent disabled:hover:text-navy"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
