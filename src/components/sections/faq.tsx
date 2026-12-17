"use client";

import { useId, useRef, useState } from "react";

const faqs: [string, string][] = [
  ["Is there a registration fee for new patients?", "Yes, new patients pay a one-time registration fee of ₹100 at their first visit."],
  ["Do you accept health insurance?", "Yes, for eligible policies. Our insurance desk supports cashless treatment and reimbursement claims, subject to insurer or TPA approval."],
  ["Are you open on Sundays?", "Yes. Our centres are open 7 days a week, including Sundays, with shorter hours on Sunday at most locations."],
  ["What should I do in an eye emergency?", "Call our 24-hour eye emergency line at 98451 95898 for sudden vision loss, an eye injury, a chemical splash, or severe eye pain."],
  ["Can I book an appointment on WhatsApp?", "Yes, message us on WhatsApp at +91 99002 42824 and our care team will help you book a slot."],
];

function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <div className="min-w-0 self-start rounded-2xl bg-white p-2 shadow-[0_10px_24px_#06234412]" aria-label="Questions before your visit">
      {faqs.map(([question, answer], index) => {
        const isOpen = openIndex === index;
        const triggerId = `${base}-trigger-${index}`;
        const panelId = `${base}-panel-${index}`;
        return (
          <div className="border-b border-[#eef1f5] px-5 last:border-0" key={question}>
            <h3 className="m-0 font-inherit">
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                ref={(element) => { refs.current[index] = element; }}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-6 border-0 bg-transparent py-5 text-left text-[17px] font-bold leading-[1.3] text-navy"
              >
                <span>{question}</span>
                <i className="relative grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#f2f1ee]" aria-hidden="true">
                  <span className="absolute h-0.5 w-3 bg-orange" />
                  <span className={`absolute h-0.5 w-3 bg-orange transition-transform duration-200 ${isOpen ? "rotate-0 opacity-0" : "rotate-90"}`} />
                </i>
              </button>
            </h3>
            <div className={`grid transition-[grid-template-rows] duration-[280ms] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`} id={panelId} role="region" aria-labelledby={triggerId}>
              <div className="min-h-0 overflow-hidden">
                <p className="m-0 pb-5 text-[15px] leading-[1.6] text-[#5b6b7b]">{answer}</p>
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
    <section className="grid grid-cols-[1fr_1.6fr] gap-10 bg-cream py-16 px-[var(--page-gutter)] scroll-mt-6 max-tablet:grid-cols-1" id="faq">
      <div>
        <h2 className="text-[clamp(26px,3vw,38px)] leading-[1.2] text-navy">Questions<br />before your visit</h2>
        <div className="mt-6 rounded-2xl bg-white p-6">
          <h3 className="text-[17px] text-navy">Talk to us</h3>
          <ul className="mt-4 grid gap-4 list-none p-0">
            <li className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-ice text-navy" aria-hidden="true">☎</span>
              <span><small className="block text-[12px] text-[#8795a6]">Enquiries</small><a className="text-[15px] font-bold text-navy" href="tel:+918026088000">080 2608 8000</a></span>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-ice text-navy" aria-hidden="true">💬</span>
              <span><small className="block text-[12px] text-[#8795a6]">WhatsApp</small><a className="text-[15px] font-bold text-navy" href="https://wa.me/919900242824" target="_blank" rel="noreferrer">+91 99002 42824</a></span>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-ice text-orange" aria-hidden="true">☎</span>
              <span><small className="block text-[12px] text-[#8795a6]">Eye emergencies only</small><a className="text-[15px] font-bold text-navy" href="tel:+919845195898">98451 95898</a></span>
            </li>
          </ul>
        </div>
      </div>
      <FaqAccordion />
    </section>
  );
}
