"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Eyebrow } from "@/components/shared/eyebrow";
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

const stats: [number, string, string][] = [
  [45, "+", "Eye Specialists"],
  [95, "%", "Satisfied patients"],
  [9, "+", "Eye Care Specialities"],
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

function TeamButton({ mobile = false }: { mobile?: boolean }) {
  return (
    <InfoButton
      className={`${arrowButtonClass(false)} shrink-0 whitespace-nowrap ${mobile ? "mt-0" : "mt-6"}`}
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
  const isDark = variant === "dark";
  return (
    <article className={`group relative min-w-0 basis-[calc((100%_-_2rem)/3)] shrink-0 snap-start overflow-hidden rounded-[14px] border-4 border-white bg-[#e8e8e8] shadow-[0_0_25px_#00000026] transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_18px_36px_#0023452e] max-wide:w-55 max-wide:basis-auto max-narrow:h-72 max-narrow:w-[calc(100vw_-_40px)] max-narrow:min-w-[calc(100vw_-_40px)] ${isDark ? "h-67.5" : "h-62"}`}>
      <Image
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        src={doctor.image}
        alt={doctor.name}
        width={220}
        height={280}
        sizes="220px"
      />
      <div
        className={`absolute inset-x-1.5 bottom-1.5 rounded-[10px] px-3 py-2.5 ${
          isDark
            ? "flex min-h-26 flex-col justify-center gap-1.5 border border-white/20 bg-navy"
            : "min-h-16 bg-white/93 shadow-[0_6px_16px_#00000014]"
        }`}
      >
        <b
          className={`block text-[11px] leading-[1.15] ${isDark ? "text-white" : "text-[#1a1a1a]"}`}
        >
          {doctor.name.toUpperCase()}
        </b>
        <span
          className={`mt-1 block text-[9px] leading-[1.4] ${isDark ? "text-white/80" : "text-[#6b7280]"}`}
        >
          {doctor.role}
        </span>
        {isDark && (
          <button
            type="button"
            className="mt-1.5 inline-flex w-fit items-center gap-1.5 rounded-full bg-orange px-3 py-1.25 text-[10px] font-bold text-white"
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
      className="bg-cream px-[var(--page-gutter)] py-[72px] scroll-mt-6 max-tablet:py-14 max-narrow:py-10"
      id="about-doctors"
    >
      <div className="mx-auto grid w-full max-w-[1152px] grid-cols-[minmax(0,526px)_minmax(0,1fr)] items-stretch gap-3.5 max-wide:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] max-tablet:grid-cols-1 max-tablet:gap-8">
        <div className="relative z-0 h-[746px] min-w-0 overflow-hidden rounded-[22px] bg-navy max-tablet:h-auto max-tablet:aspect-[16/9] max-narrow:aspect-[4/3]">
          <Image
            className="h-full w-full object-cover max-tablet:object-top"
            src="/images/about/doctors-corridor.webp"
            alt="Three Nethradhama specialists standing in a hospital corridor"
            fill
            sizes="(max-width: 900px) 100vw, 526px"
          />
          <span className="absolute bottom-[10.5%] left-[5%] rounded-xl bg-white/87 px-4 py-2.5 text-sm font-bold text-navy shadow-[0_4px_16px_#00000021]">
            Modern Equipment
          </span>
          <span className="absolute top-[61%] right-[5%] rounded-xl bg-white/87 px-4 py-2.5 text-sm font-bold text-navy shadow-[0_4px_16px_#00000021]">
            Certified Clinic
          </span>
        </div>

        <div className="relative z-1 flex min-w-0 flex-col overflow-hidden">
          <div className="flex items-start justify-between gap-5 max-narrow:flex-col">
            <div className="min-w-0 max-w-110">
              <Eyebrow dash={false}>Meet the specialists</Eyebrow>
              <h2 className="mb-4 text-[clamp(28px,3vw,38px)] leading-[1.25] text-navy">
                The <span className="text-orange">Right Eye Specialist</span>
                <br />
                For Your Specific Eye
                <br />
                Concern
              </h2>
            </div>
            <div className="max-narrow:hidden">
              <TeamButton />
            </div>
          </div>
          <p className="mb-9 max-w-124 text-base leading-[1.65] text-[#353535]">
            Our eye doctors work in subspeciality teams, so your care is led by
            a specialist who focuses on your type of eye condition. Search our
            doctors by speciality or branch, and book a consultation.
          </p>

          <div className="mb-7 hidden max-narrow:block">
            <TeamButton mobile />
          </div>

          <div className="mb-9 grid grid-cols-3 gap-5 max-narrow:mb-7 max-narrow:gap-3">
            {stats.map(([value, suffix, label]) => (
              <div key={label} className="min-w-0">
                <strong className="block text-[40px] leading-none text-orange max-narrow:text-[32px]">
                  {value}{suffix}
                </strong>
                <b className="mt-3 block text-[14px] leading-[1.25] text-navy max-narrow:text-[11px]">{label}</b>
              </div>
            ))}
          </div>

          <div
            ref={sliderRef}
            data-auto-slide
            className="mt-auto flex snap-x snap-mandatory items-end gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-narrow:-mx-[var(--page-gutter)] max-narrow:px-[var(--page-gutter)] max-narrow:[scroll-padding-inline:var(--page-gutter)]"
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

          <div className="mt-7 flex items-center gap-3 max-narrow:hidden">
            <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#b8b8b8]">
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
              className="grid h-9 w-9 place-items-center rounded-full border border-navy text-base text-navy transition-[transform,background-color,color,opacity] duration-300 hover:-translate-x-1 hover:bg-navy hover:text-white disabled:cursor-not-allowed disabled:opacity-100 disabled:hover:translate-x-0 disabled:hover:bg-transparent disabled:hover:text-navy"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next specialist"
              disabled={activeDoctor === doctors.length - 1}
              onClick={() => moveSlider(1)}
              className="grid h-9 w-9 place-items-center rounded-full border border-navy text-base text-navy transition-[transform,background-color,color,opacity] duration-300 hover:translate-x-1 hover:bg-navy hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-x-0 disabled:hover:bg-transparent disabled:hover:text-navy"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
