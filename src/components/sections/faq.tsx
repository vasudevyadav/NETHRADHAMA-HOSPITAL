import { ChatBubbleOvalLeftIcon, MinusIcon, PhoneIcon, PlusIcon } from "@heroicons/react/24/outline";

const faqs: [string, string][] = [
  ["Is there a registration fee for new patients?", "Yes, new patients pay a one-time registration fee of ₹100 at their first visit."],
  ["Do you accept health insurance?", "Yes, for eligible policies. Our insurance desk supports cashless treatment and reimbursement claims, subject to insurer or TPA approval."],
  ["Are you open on Sundays?", "Yes. Our centres are open 7 days a week, including Sundays, with shorter hours on Sunday at most locations."],
  ["What should I do in an eye emergency?", "Call our 24-hour eye emergency line at 98451 95898 for sudden vision loss, an eye injury, a chemical splash, or severe eye pain."],
  ["Can I book an appointment on WhatsApp?", "Yes, message us on WhatsApp at +91 99002 42824 and our care team will help you book a slot."],
];

function FaqAccordion() {
  return (
    <div className="min-w-0 self-start rounded-[28px] bg-white px-7 py-2 max-narrow:px-4">
      {faqs.map(([question, answer], index) => (
        <details key={question} name="home-faq" open={index === 0} className="group border-b border-[#dce2e9] last:border-0">
          <summary className="flex list-none items-center justify-between gap-4 py-5 text-[clamp(16px,1.4vw,20px)] font-medium leading-snug [&::-webkit-details-marker]:hidden">
            {question}
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#ebeff4] text-navy group-open:bg-orange group-open:text-white" aria-hidden="true">
              <PlusIcon className="size-4 stroke-2 group-open:hidden" />
              <MinusIcon className="hidden size-4 stroke-2 group-open:block" />
            </span>
          </summary>
          <p className="m-0 pb-5 text-[clamp(15px,1.35vw,20px)] leading-[1.45] text-[#505c73]">{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function Faq() {
  return (
    <section className="mx-auto grid max-w-[1248px] grid-cols-[440fr_728fr] gap-[clamp(28px,5.2vw,80px)] py-[clamp(28px,3.35vw,48px)] [font-family:system-ui,sans-serif] text-[#243675] max-tablet:px-4 scroll-mt-6 max-tablet:grid-cols-1" id="faq">
      <div>
        <h2 className="text-[clamp(30px,3.9vw,56px)] font-medium! leading-[1.08] tracking-[-.04em]">Questions<br />before your visit</h2>
        <div className="mt-7 rounded-[28px] bg-white p-6">
          <h3 className="text-[20px]">Talk to us</h3>
          <ul className="mt-4 grid gap-4 list-none p-0">
            <li className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#ebeff4] text-[#126dbf]" aria-hidden="true"><PhoneIcon className="size-4" /></span>
              <span><small className="block text-[14px] text-[#505c73]">Enquiries</small><a className="text-[15px] font-medium" href="tel:+918026088000">080 2608 8000</a></span>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#ebeff4] text-[#126dbf]" aria-hidden="true"><ChatBubbleOvalLeftIcon className="size-4" /></span>
              <span><small className="block text-[14px] text-[#505c73]">WhatsApp</small><a className="text-[15px] font-medium" href="https://wa.me/919900242824" target="_blank" rel="noreferrer">+91 99002 42824</a></span>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#ebeff4] text-orange" aria-hidden="true"><PhoneIcon className="size-4" /></span>
              <span><small className="block text-[14px] text-[#505c73]">Eye emergencies only</small><a className="text-[15px] font-medium" href="tel:+919845195898">98451 95898</a></span>
            </li>
          </ul>
        </div>
      </div>
      <FaqAccordion />
    </section>
  );
}
