"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { Eyebrow } from "@/components/shared/eyebrow";
import { InsuranceButton, textButtonClass } from "@/components/shared/interaction-provider";

const faqs: [string, string][] = [
  ["How do I choose the right eye specialist?", "Start with your symptom or known condition and preferred location. If you are unsure, select 'I am not sure' in the appointment form so the care team can guide you."],
  ["What should I bring to my first appointment?", "Bring your previous eye reports, current prescription glasses, medication list and any insurance documents. A family member is welcome to join you."],
  ["Do you offer video consultations?", "Yes. Video consultations are available for selected follow-ups and specialist reviews. Our care team will confirm eligibility when you book."],
  ["How should I prepare for cataract surgery?", "Your doctor will provide a personalised checklist. Plan transport home, share your medication history and follow the fasting instructions provided by the hospital."],
  ["What does a new patient need to know?", "You can arrive 15 minutes before your appointment for registration. Our coordinators will guide you through every step of your visit."],
];

function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <div className="min-w-0 self-start" aria-label="Frequently asked questions">
      {faqs.map(([question, answer], index) => {
        const isOpen = openIndex === index;
        const triggerId = `${base}-trigger-${index}`;
        const panelId = `${base}-panel-${index}`;
        return (
          <div className="group mb-4 last:mb-0 px-6 rounded-[17px] bg-white overflow-hidden max-narrow:px-5 max-narrow:rounded-[14px]" key={question}>
            <h3 className="m-0 font-inherit">
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                ref={(element) => { refs.current[index] = element; }}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                onKeyDown={(event) => {
                  const next = event.key === "ArrowDown" ? (index + 1) % faqs.length : event.key === "ArrowUp" ? (index + faqs.length - 1) % faqs.length : event.key === "Home" ? 0 : event.key === "End" ? faqs.length - 1 : null;
                  if (next === null) return; event.preventDefault(); refs.current[next]?.focus();
                }}
                className={`flex items-center justify-between gap-6 w-full py-6 border-0 bg-transparent font-inherit text-[19px] font-bold leading-[1.3] text-inherit text-left cursor-pointer [@media(hover:hover)]:hover:text-[#b54700] focus-visible:outline-offset-[-3px] focus-visible:rounded-md max-wide:text-[17px] max-wide:gap-4 max-wide:py-5.5 ${isOpen ? "pb-4.5" : ""}`}
              >
                <span>{question}</span>
                <i className="relative flex items-center justify-center w-5 h-5 shrink-0" aria-hidden="true">
                  <span className="absolute w-2.5 h-0.5 bg-orange" />
                  <span className={`absolute w-2.5 h-0.5 bg-orange transition-transform duration-200 motion-reduce:transition-none ${isOpen ? "rotate-0" : "rotate-90"}`} />
                </i>
              </button>
            </h3>
            <div className={`grid transition-[grid-template-rows] duration-[280ms] motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`} id={panelId} role="region" aria-labelledby={triggerId}>
              <div className="min-h-0 overflow-hidden">
                <p className="text-[#7d8595] text-[17px] leading-[1.55] m-0 pb-6.5 max-wide:text-[15px]">{answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Faq() {
  return (
    <section className="grid grid-cols-[.74fr_1.26fr] gap-12 bg-[#f3e7e1] pt-19 pb-21.25 px-[var(--page-gutter)] scroll-mt-6 max-wide:gap-7.5 max-tablet:grid-cols-1" id="faq">
      <div className="max-tablet:max-w-[600px]">
        <Eyebrow>Before your visit</Eyebrow>
        <h2 className="text-[clamp(32px,3vw,44px)] leading-[1.25] mb-7.5">Answers That Help<br />You Arrive Prepared.</h2>
        <p className="text-[#3d3d3d] text-base leading-[1.8]">Practical information about appointments, insurance, surgery and recovery.</p>
        <div className="mt-7 bg-navy text-white py-5.5 px-5 rounded-2xl max-narrow:px-4.5" id="insurance">
          <div className="flex items-center gap-4">
            <Image className="w-12 h-12 rounded-full shrink-0" src="/images/insurance.webp" alt="" width={69} height={69} />
            <div className="flex flex-col gap-2.5">
              <b className="text-lg leading-[1.3] max-narrow:text-[17px]">Insurance &amp; cashless support</b>
              <span className="text-sm leading-[1.5] text-[#e0e8ef]">Check eligibility and required documentation before your appointment.</span>
              <InsuranceButton className={`${textButtonClass} text-sm font-bold`}>View insurance information →</InsuranceButton>
            </div>
          </div>
        </div>
      </div>
      <FaqAccordion />
    </section>
  );
}
