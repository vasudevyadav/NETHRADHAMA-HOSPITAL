"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import awardsImage from "../../../public/Nethradhama-Awards-Collage.png";
import doctorImage from "../../../public/Doctor-visual-1.webp";
import milestoneImage from "../../../public/Nethradhama-Hospital-Milestone-Arch.png";
import { Eyebrow } from "@/components/shared/eyebrow";
import { CountUp } from "@/components/shared/count-up";
import {
  InfoButton,
  BookingLink,
} from "@/components/shared/interaction-provider";
import { arrowButtonClass } from "@/components/shared/arrow-button";
import { outlineButtonClass } from "@/components/shared/outline-button";

const tabLabels = ["About Us", "Milestones", "Awards"];

const imagePlaceholder =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16'%3E%3Crect width='16' height='16' fill='%23f3ebe8'/%3E%3C/svg%3E";

const tabImages = [
  {
    src: doctorImage,
    alt: "Prof. Dr. Sri Ganesh, Chairman and Managing Director",
  },
  {
    src: milestoneImage,
    alt: "Nethradhama hospital milestone",
  },
  {
    src: awardsImage,
    alt: "Nethradhama awards and recognition collage",
  },
] as const;

const tabContent = [
  {
    eyebrow: "About Nethradhama",
    heading: (
      <>
        From First Consultation to Surgery
        <br />
        An Expert With You Always
      </>
    ),
    description:
      "Nethradhama is a super speciality eye hospital in Bangalore with 8 branches across Karnataka. Led by Chairman Prof. Dr. Sri Ganesh, our subspecialists treat cataract, refractive errors, retinal disease, glaucoma, corneal conditions, uveitis, children's eye problems and oculoplastic conditions. Our insurance desk supports cashless claims for eligible policies.",
    button: "Know More →",
    dialogTitle: "About Nethradhama",
    dialogCopy:
      "Nethradhama provides specialist eye care across Karnataka. The care team helps patients find a specialist and hospital for their needs.",
    stats: [
      [5, " lakhs+", "Cataract Surgeries", "◌"],
      [1, " lakh+", "Refractive Surgeries", "♙"],
    ] as const,
  },
  {
    eyebrow: "Our Milestones",
    heading: (
      <>
        Three Decades of
        <br />
        Eye Care in Bangalore
      </>
    ),
    description:
      "Nethradhama began as an eye clinic in Jayanagar in 1994. By 2008, we had opened our super speciality hospital, set up Shraddha Eye Bank for corneal transplants and became the first eye hospital in India to receive NABH accreditation. What followed took us from one city to 8 hospitals and 10 vision centers across Karnataka.",
    button: "Explore Journey →",
    dialogTitle: "Nethradhama milestones",
    dialogCopy:
      "From its beginnings in 1994, Nethradhama has expanded specialist services, technology and access to trusted eye care across Karnataka.",
    stats: [
      [1994, "", "Journey Began", "◷"],
      [31, "+ years", "Eye-care Experience", "♙"],
    ] as const,
  },
  {
    eyebrow: "Awards & Recognition",
    heading: (
      <>
        60+ National &amp; International
        <br />
        Awards for Hospital Quality
      </>
    ),
    description:
      "We have received 60+ national and international awards, most for hospital quality and patient services. They include AHPI's Patient Friendly Hospital award and International Best Practice ratings for improving our insurance-claim services.",
    button: "Know More →",
    dialogTitle: "Awards and recognition",
    dialogCopy:
      "The hospital highlights quality accreditation and national and international recognition. Contact the team for current award and accreditation records.",
    stats: [
      [60, "+", "National & Global Awards", "♧"],
      [1, "st", "NABH Accredited Eye Hospital", "★"],
    ] as const,
  },
];

function StatIcon({ label, fallback }: { label: string; fallback: string }) {
  if (label === "Cataract Surgeries") {
    return (
      <svg
        aria-hidden="true"
        className="h-9 w-9 max-narrow:h-7 max-narrow:w-7"
        viewBox="0 0 48 48"
        fill="none"
      >
        <path
          d="M5 27.5 9.5 15M43 27.5 38.5 15M19 28h10"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle
          cx="12.5"
          cy="30"
          r="7.5"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle
          cx="35.5"
          cy="30"
          r="7.5"
          stroke="currentColor"
          strokeWidth="1.8"
        />
      </svg>
    );
  }

  if (label === "Refractive Surgeries") {
    return (
      <svg
        aria-hidden="true"
        className="h-9 w-9 max-narrow:h-7 max-narrow:w-7"
        viewBox="0 0 48 48"
        fill="none"
      >
        <circle cx="22" cy="14" r="7" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M9 40v-5c0-8 5.5-13 13-13 4.2 0 7.8 1.6 10.1 4.5M30 35l4 4 8-9"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return <span aria-hidden="true">{fallback}</span>;
}

function AboutTabsBar({
  active,
  setActive,
  base,
  refs,
}: {
  active: number;
  setActive: (index: number) => void;
  base: string;
  refs: React.MutableRefObject<(HTMLButtonElement | null)[]>;
}) {
  return (
    <div
      className="flex max-w-[600px] overflow-x-auto border-b border-[#292929] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      role="tablist"
      aria-label="About Nethradhama"
    >
      {tabLabels.map((tab, index) => (
        <button
          type="button"
          role="tab"
          key={tab}
          id={`${base}-tab-${index}`}
          aria-controls={`${base}-panel`}
          aria-selected={active === index}
          tabIndex={active === index ? 0 : -1}
          ref={(element) => {
            refs.current[index] = element;
          }}
          onClick={() => setActive(index)}
          onKeyDown={(event) => {
            const next =
              event.key === "ArrowRight"
                ? (index + 1) % tabLabels.length
                : event.key === "ArrowLeft"
                  ? (index + tabLabels.length - 1) % tabLabels.length
                  : event.key === "Home"
                    ? 0
                    : event.key === "End"
                      ? tabLabels.length - 1
                      : null;
            if (next === null) return;
            event.preventDefault();
            setActive(next);
            refs.current[next]?.focus();
          }}
          className="min-w-[33.333%] shrink-0 whitespace-nowrap border-0 border-b-4 border-transparent bg-transparent px-7 pb-5 text-[21px] font-normal text-navy cursor-pointer aria-selected:border-orange aria-selected:text-orange aria-selected:font-bold first:pl-0 max-narrow:min-w-auto max-narrow:flex-1 max-narrow:px-3 max-narrow:pb-3.5 max-narrow:text-[15px]"
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

export function About() {
  const [active, setActive] = useState(0);
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const content = tabContent[active];
  return (
    <section
      className="bg-cream pt-13.75 pb-12 px-[var(--page-gutter)] scroll-mt-6 max-narrow:pt-8 max-narrow:pb-8"
      id="about"
    >
      <AboutTabsBar
        active={active}
        setActive={setActive}
        base={base}
        refs={refs}
      />
      <div
        role="tabpanel"
        id={`${base}-panel`}
        aria-labelledby={`${base}-tab-${active}`}
      >
        <div className="grid grid-cols-[1.15fr_1fr] gap-16.25 mt-6 items-center max-tablet:grid-cols-1 max-tablet:mt-10 max-narrow:mt-8 max-narrow:gap-9">
          <div key={active} className="min-w-0 animate-slide-appear">
            <Eyebrow className="tracking-normal!" dash={false}>
              {content.eyebrow}
            </Eyebrow>
            <h2 className="text-[clamp(23px,3vw,43px)] lg:mb-6.5 mb-4">
              {content.heading}
            </h2>
            <p className="text-base text-[#353535] leading-[1.85]">
              {content.description}
            </p>
            <InfoButton
              className={`${arrowButtonClass(false)} mt-8`}
              title={content.dialogTitle}
              content={
                <>
                  <p>{content.dialogCopy}</p>
                  <BookingLink className={outlineButtonClass}>
                    Plan your visit →
                  </BookingLink>
                </>
              }
            >
              {content.button}
            </InfoButton>
            <div className="flex flex-wrap gap-8 mt-11 max-narrow:flex-col max-narrow:gap-3 max-narrow:mt-8">
              {content.stats.map(([value, suffix, label, icon]) => (
                <span
                  className="group flex w-fit min-w-0 min-h-23 items-center gap-4 rounded-xl bg-navy p-2.5 pr-5 text-white shadow-[0_8px_18px_#00244312] transition-[transform,box-shadow,background-color] duration-300 [@media(hover:hover)]:hover:-translate-y-1.5 [@media(hover:hover)]:hover:bg-[#062344] [@media(hover:hover)]:hover:shadow-[0_16px_28px_#06234455] motion-reduce:transition-none max-wide:gap-3 max-narrow:w-full max-narrow:min-h-20 max-narrow:p-2"
                  key={label}
                >
                  <span className="flex items-center justify-center bg-orange text-white rounded-full lg:w-12 h-12 shrink-0 text-[28px] transition-[transform,background-color] duration-300 [@media(hover:hover)]:group-hover:scale-110 [@media(hover:hover)]:group-hover:-rotate-6 [@media(hover:hover)]:group-hover:bg-navy motion-reduce:transition-none max-wide:w-12 max-wide:h-12 max-narrow:w-12 max-narrow:h-12 max-narrow:text-lg">
                    <StatIcon label={label} fallback={icon} />
                  </span>
                  <strong className="text-xl whitespace-nowrap max-wide:text-lg max-narrow:text-[14px]">
                    <CountUp value={value} suffix={suffix} />
                    <small className="block whitespace-normal font-normal text-[15px] mt-2 max-wide:text-sm max-narrow:mt-1 max-narrow:text-[11px] max-narrow:leading-[1.25]">
                      {label}
                    </small>
                  </strong>
                </span>
              ))}
            </div>
          </div>
          <Image
            key={`about-image-${active}`}
            className="block w-full h-auto self-center justify-self-end object-contain max-tablet:min-h-0 max-tablet:w-[min(100%,580px)] max-tablet:ml-auto max-narrow:max-w-[410px] max-narrow:justify-self-center max-narrow:mx-auto"
            src={tabImages[active].src}
            alt={tabImages[active].alt}
            sizes="(max-width: 620px) calc(100vw - 40px), (max-width: 900px) calc(100vw - 48px), 45vw"
            placeholder={imagePlaceholder}
            loading={active === 0 ? "eager" : "lazy"}
          />
        </div>
      </div>
    </section>
  );
}
