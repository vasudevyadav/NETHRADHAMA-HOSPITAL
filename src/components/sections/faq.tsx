"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { Eyebrow } from "@/components/shared/eyebrow";
import {
  InsuranceButton,
  textButtonClass,
} from "@/components/shared/interaction-provider";

const faqs: [string, string][] = [
  [
    "How do I choose an eye hospital in Bangalore?",
    "Check four things: a subspecialist for your specific condition, quality accreditation, surgical experience with your procedure, and clear information on cost and insurance. Nethradhama was the first eye hospital in India to receive NABH accreditation, in 2008, and has completed over 5 lakh cataract surgeries.",
  ],
  [
    "Does Nethradhama accept cashless insurance?",
    "Yes, for eligible policies. Our insurance desk supports cashless treatment and reimbursement claims, including cataract surgery, LASIK and SMILE. Coverage depends on your policy terms and insurer or TPA approval.",
  ],
  [
    "Where can I get emergency eye care in Bangalore at night?",
    "Our Jayanagar Centre of Excellence provides 24-hour emergency eye care. Call our emergency line for sudden vision loss, an eye injury, a chemical splash, new flashes or floaters, or severe eye pain.",
  ],
  [
    "What's the difference between LASIK and SMILE Pro?",
    "LASIK creates a thin flap in the cornea before reshaping it with a laser. SMILE Pro creates no flap: it removes a small disc of tissue through a small incision, using the ZEISS VISUMAX 800. Which one suits you depends on your prescription, corneal thickness and eye health.",
  ],
  [
    "Is Nethradhama a general clinic or a super speciality eye hospital?",
    "Nethradhama is a super speciality eye hospital. It has separate subspecialist teams for cataract, refractive surgery, retina, glaucoma, cornea, uvea, children's eyes and oculoplasty.",
  ],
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
          <div
            className="group mb-4 last:mb-0 px-6 rounded-[17px] bg-white overflow-hidden max-narrow:px-5 max-narrow:rounded-[14px]"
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
                  const next =
                    event.key === "ArrowDown"
                      ? (index + 1) % faqs.length
                      : event.key === "ArrowUp"
                        ? (index + faqs.length - 1) % faqs.length
                        : event.key === "Home"
                          ? 0
                          : event.key === "End"
                            ? faqs.length - 1
                            : null;
                  if (next === null) return;
                  event.preventDefault();
                  refs.current[next]?.focus();
                }}
                className={`flex items-center justify-between gap-6 w-full py-6 border-0 bg-transparent font-inherit text-[19px] font-bold leading-[1.3] text-inherit text-left cursor-pointer [@media(hover:hover)]:hover:text-[#b54700] focus-visible:outline-offset-[-3px] focus-visible:rounded-md max-wide:text-[17px] max-wide:gap-4 max-wide:py-5.5 ${isOpen ? "pb-4.5" : ""}`}
              >
                <span>{question}</span>
                <i
                  className="relative flex items-center justify-center w-5 h-5 shrink-0"
                  aria-hidden="true"
                >
                  <span className="absolute w-2.5 h-0.5 bg-orange" />
                  <span
                    className={`absolute w-2.5 h-0.5 bg-orange transition-transform duration-200 motion-reduce:transition-none ${isOpen ? "rotate-0" : "rotate-90"}`}
                  />
                </i>
              </button>
            </h3>
            <div
              className={`grid transition-[grid-template-rows] duration-[280ms] motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="text-[#7d8595] text-[17px] leading-[1.55] m-0 pb-6.5 max-wide:text-[15px]">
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

export function Faq() {
  return (
    <section
      className="grid grid-cols-[.74fr_1.26fr] gap-12 bg-[#f3e7e1] lg:pt-19 pt-12 pb-12 lg:pb-21.25 px-[var(--page-gutter)] scroll-mt-6 max-wide:gap-7.5 max-tablet:grid-cols-1 items-center"
      id="faq"
    >
      <div className="max-tablet:max-w-[600px]">
        <Eyebrow>Frequently asked questions</Eyebrow>
        <h2 className="text-[clamp(32px,3vw,44px)] leading-[1.25] mb-7.5">
          What Patients Actually
          <br />
          Need To Know
        </h2>
        {/* <p className="text-[#3d3d3d] text-base leading-[1.8]">
          Clear answers about choosing a hospital, cashless insurance, emergency
          care and specialist treatments.
        </p> */}
        <div
          className="mt-7 bg-navy text-white py-5.5 px-5 rounded-2xl max-narrow:px-4.5"
          id="insurance"
        >
          <div className="flex items-center gap-4">
            <Image
              className="w-12 h-12 rounded-full shrink-0"
              src="/images/insurance.webp"
              alt=""
              width={69}
              height={69}
            />
            <div className="flex flex-col gap-2.5">
              <b className="text-lg leading-[1.3] text-orange max-narrow:text-[17px]">
                Cashless Insurance · 30+ Insurers
              </b>

              <b className="text-lg leading-[1.3]  max-narrow:text-[17px]">
                30+ Insurers
              </b>
              <b className="text-lg leading-[1.3 max-narrow:text-[17px]">
                TPA · CGHS · ESI.
              </b>
              <span className="text-sm leading-[1.5] text-[#e0e8ef]">
                Coverage is subject to insurer or TPA approval.
              </span>
              <InsuranceButton
                className={`${textButtonClass} text-sm font-bold`}
              >
                View insurance information →
              </InsuranceButton>
            </div>
          </div>
        </div>
      </div>
      <FaqAccordion />
    </section>
  );
}
