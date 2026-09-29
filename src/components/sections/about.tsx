"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { Eyebrow } from "@/components/shared/eyebrow";
import { CountUp } from "@/components/shared/count-up";
import { InfoButton, BookingLink, ContactLinks } from "@/components/shared/interaction-provider";
import { arrowButtonClass } from "@/components/shared/arrow-button";
import { outlineButtonClass } from "@/components/shared/outline-button";

const tabLabels = ["About us", "Milestones", "Awards"];

function AboutTabsBar({ active, setActive, base, refs }: { active: number; setActive: (index: number) => void; base: string; refs: React.MutableRefObject<(HTMLButtonElement | null)[]> }) {
  return (
    <div className="flex justify-between max-w-[600px] border-b border-[#292929] max-narrow:flex-wrap" role="tablist" aria-label="About Nethradhama">
      {tabLabels.map((tab, index) => (
        <button
          type="button"
          role="tab"
          key={tab}
          id={`${base}-tab-${index}`}
          aria-controls={`${base}-panel-${index}`}
          aria-selected={active === index}
          tabIndex={active === index ? 0 : -1}
          ref={(element) => { refs.current[index] = element; }}
          onClick={() => setActive(index)}
          onKeyDown={(event) => {
            const next = event.key === "ArrowRight" ? (index + 1) % tabLabels.length : event.key === "ArrowLeft" ? (index + tabLabels.length - 1) % tabLabels.length : event.key === "Home" ? 0 : event.key === "End" ? tabLabels.length - 1 : null;
            if (next === null) return; event.preventDefault(); setActive(next); refs.current[next]?.focus();
          }}
          className="text-[21px] px-[35px] pb-5 font-normal border-0 border-b-4 border-transparent bg-transparent text-navy cursor-pointer aria-selected:border-orange aria-selected:text-orange aria-selected:font-bold first:pl-0 first:pr-16.5 max-narrow:text-base max-narrow:px-2"
        >{tab}</button>
      ))}
    </div>
  );
}

export function About() {
  const [active, setActive] = useState(0);
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <section className="bg-cream pt-13.75 pb-20 px-[var(--page-gutter)] scroll-mt-6" id="about">
      <AboutTabsBar active={active} setActive={setActive} base={base} refs={refs} />
      {tabLabels.map((tab, index) => (
        <div role="tabpanel" key={tab} id={`${base}-panel-${index}`} aria-labelledby={`${base}-tab-${index}`} hidden={active !== index} tabIndex={0}>
          {index === 0 ? (
            <div className="grid grid-cols-[1.15fr_1fr] gap-16.25 mt-16.25 items-center max-tablet:grid-cols-1 max-tablet:mt-10">
              <div className="min-w-0">
                <Eyebrow className="tracking-normal!" dash={false}>Who we are?</Eyebrow>
                <h2 className="text-[clamp(34px,3vw,44px)] mb-6.5">The Great Place for<br />Exceptional Eye Care</h2>
                <p className="text-base text-[#353535] leading-[1.85]">For over 31+ years, Nethradhama Eye Hospital has combined clinical excellence, advanced technology, and compassionate care to protect the gift of sight. Our specialists provide trusted, patient-first eye care at every stage of life.</p>
                <InfoButton className={`${arrowButtonClass(false)} mt-8`} title="About Nethradhama" content={<><p>Nethradhama provides specialist eye care across Karnataka. The care team helps patients find a specialist and hospital for their needs.</p><p>Explore treatments, meet the specialists, or contact the care team to plan a visit.</p><BookingLink className={outlineButtonClass}>Plan your visit →</BookingLink></>}>Know More →</InfoButton>
                <div className="flex gap-10 mt-11 max-wide:gap-5 max-narrow:gap-5.5 max-narrow:flex-wrap">
                  <span className="flex items-center gap-4.5">
                    <b className="flex items-center justify-center bg-navy text-white rounded-full w-18 h-18 shrink-0 text-[28px] max-wide:w-13.5 max-wide:h-13.5">◌</b>
                    <strong className="text-xl whitespace-nowrap max-wide:text-lg max-narrow:text-lg"><CountUp value={5} suffix=" lakhs+" /><small className="block font-normal text-[17px] mt-2 max-wide:text-sm">Cataract Surgeries</small></strong>
                  </span>
                  <span className="flex items-center gap-4.5">
                    <b className="flex items-center justify-center bg-navy text-white rounded-full w-18 h-18 shrink-0 text-[28px] max-wide:w-13.5 max-wide:h-13.5">♙</b>
                    <strong className="text-xl whitespace-nowrap max-wide:text-lg max-narrow:text-lg"><CountUp value={1} suffix=" lakh+" /><small className="block font-normal text-[17px] mt-2 max-wide:text-sm">Refractive Surgeries</small></strong>
                  </span>
                </div>
              </div>
              <Image className="block w-full h-auto self-center object-contain max-tablet:min-h-0 max-tablet:w-[min(100%,580px)] max-tablet:justify-self-center max-narrow:max-w-[520px] max-narrow:mx-auto" src="/Doctor%20visual.png" alt="Prof. Dr. Sri Ganesh, Chairman and Managing Director" width={2380} height={2376} sizes="(max-width: 900px) 100vw, 45vw" />
            </div>
          ) : (
            <div className="pt-13.75 min-h-[570px] max-w-[1000px] max-narrow:min-h-[450px] max-narrow:pt-8.75">
              <Eyebrow dash={false}>{tab}</Eyebrow>
              <h2>{index === 1 ? "A Journey Dedicated To Better Vision." : "A Commitment To Quality Eye Care."}</h2>
              {index === 1 ? (
                <div className="grid grid-cols-2 gap-6 mt-10 max-narrow:grid-cols-1">
                  <article className="p-8 bg-white rounded-2xl"><strong className="text-orange text-[32px]">1994</strong><p>Serving patients with specialist eye care.</p></article>
                  <article className="p-8 bg-white rounded-2xl"><strong className="text-orange text-[32px]">30+ years</strong><p>Clinical education, quality improvement and investment in eye-care technology.</p></article>
                </div>
              ) : (
                <>
                  <p>The homepage highlights NABH accreditation and over 60 national and international awards.</p>
                  <p>Contact the hospital for its current accreditation details and award records.</p>
                  <ContactLinks />
                </>
              )}
            </div>
          )}
        </div>
      ))}
    </section>
  );
}
