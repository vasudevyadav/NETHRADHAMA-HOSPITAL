"use client";

import { useId, useRef, useState } from "react";
import { Eyebrow } from "@/components/shared/eyebrow";
import { InsuranceButton, textButtonClass } from "@/components/shared/interaction-provider";

const faqs: [string, string][] = [
  [
    "How do I choose the right eye specialist?",
    "Start with your symptom or known condition and preferred location. If you are unsure, select 'I am not sure' in the appointment form so the care team can guide you.",
  ],
  [
    "What should I bring to my first appointment?",
    "Bring a valid ID, any previous prescriptions or scans, your current medication list and your insurance details if you plan to claim cashless treatment.",
  ],
  [
    "Do you offer video consultations?",
    "Yes, for follow-ups and select conditions. Call the care team to check whether a video consultation suits your case before booking.",
  ],
  [
    "How should I prepare for cataract surgery?",
    "Your specialist will confirm pre-surgery tests, fasting instructions and which medications to pause. Arrange for someone to accompany you home afterwards.",
  ],
  [
    "What does a new patient need to know?",
    "Arrive 20 minutes early for registration, expect pupil dilation during your eye checkup, and ask our team about cashless insurance before your consultation.",
  ],
];

function AboutFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function focusItem(index: number) {
    refs.current[index]?.focus();
  }

  return (
    <div
      className="flex min-w-0 flex-1 flex-col gap-4"
      aria-label="Before your visit — frequently asked questions"
    >
      {faqs.map(([question, answer], index) => {
        const isOpen = openIndex === index;
        const triggerId = `${base}-trigger-${index}`;
        const panelId = `${base}-panel-${index}`;
        return (
          <div
            className="overflow-hidden rounded-xl bg-white px-6 transition-shadow duration-300 data-[open=true]:shadow-[0_10px_30px_#0023450a] max-narrow:px-5"
            data-open={isOpen}
            key={question}
          >
            <h3 className="m-0 font-inherit">
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                ref={(element) => {
                  refs.current[index] = element;
                }}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                onKeyDown={(event) => {
                  switch (event.key) {
                    case "ArrowDown":
                      event.preventDefault();
                      focusItem((index + 1) % faqs.length);
                      break;
                    case "ArrowUp":
                      event.preventDefault();
                      focusItem((index + faqs.length - 1) % faqs.length);
                      break;
                    case "Home":
                      event.preventDefault();
                      focusItem(0);
                      break;
                    case "End":
                      event.preventDefault();
                      focusItem(faqs.length - 1);
                      break;
                  }
                }}
                className={`flex w-full items-center justify-between gap-6 border-0 bg-transparent text-left font-inherit text-lg leading-[1.3] font-bold text-navy cursor-pointer max-narrow:text-base ${isOpen ? "pt-5.5 pb-3" : "py-5.5"}`}
              >
                <span>{question}</span>
                <span
                  className="relative block h-5 w-5 shrink-0 text-orange"
                  aria-hidden="true"
                >
                  <span className="absolute left-1/2 top-1/2 h-0.5 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current" />
                  <span
                    className={`absolute left-1/2 top-1/2 h-3 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none ${isOpen ? "scale-y-0" : "scale-y-100"}`}
                  />
                </span>
              </button>
            </h3>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!isOpen}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="m-0 max-w-180 pb-5.5 text-base leading-[1.55] text-[#6b7280] max-narrow:text-sm">
                  {answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function AboutFaq() {
  return (
    <section className="flex gap-12 bg-cream px-[var(--page-gutter)] py-[66px] max-wide:gap-8 max-tablet:flex-col max-narrow:py-12">
      <div className="w-105 shrink-0 max-tablet:w-full">
        <Eyebrow dash={false}>Before your visit</Eyebrow>
        <h2 className="mb-5 text-[clamp(23px,3vw,38px)] leading-[1.2] text-navy">
          Answers That Help You Arrive Prepared.
        </h2>
        <p className="mb-6 text-base leading-[1.7] text-[#3d3d3d]">
          Practical information about appointments, insurance, surgery and
          recovery.
        </p>
        <div className="flex items-center gap-4 rounded-xl bg-navy p-5">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#fbdbc5]">
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fe6601" strokeWidth="2" strokeLinecap="round">
              <path d="M9 12l2 2 4-4M19 13c0 5-3.5 7.5-7.66 8.95a.6.6 0 0 1-.33 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1 1 0 0 1 1.52 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1Z" />
            </svg>
          </span>
          <div className="flex flex-1 flex-col gap-2 text-white">
            <b className="text-lg leading-[1.3]">Insurance &amp; cashless support</b>
            <span className="text-sm leading-[1.5] text-[#c4d2df]">
              Check eligibility and required documentation before your
              appointment.
            </span>
            <InsuranceButton className={`${textButtonClass} text-sm font-bold`}>
              View insurance information →
            </InsuranceButton>
          </div>
        </div>
      </div>
      <AboutFaqAccordion />
    </section>
  );
}
