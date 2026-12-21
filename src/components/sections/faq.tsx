import { ChatBubbleOvalLeftIcon, MinusIcon, PhoneIcon, PlusIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";

const faqs: [string, string][] = [
  ["How do I choose an eye hospital in Bangalore?", "Check four things: a subspecialist for your specific condition, quality accreditation, surgical experience with your procedure, and clear information on cost and insurance. Nethradhama was the first eye hospital in India to receive NABH accreditation, in 2008, and has completed over 5 lakh cataract surgeries."],
  ["Does Nethradhama accept cashless insurance?", "Yes, for eligible policies. Our insurance desk supports cashless treatment and reimbursement claims, including cataract surgery, LASIK and SMILE. Coverage depends on your policy terms and insurer or TPA approval."],
  ["Where can I get emergency eye care in Bangalore at night?", "Our Jayanagar Centre of Excellence provides 24-hour emergency eye care. Call our emergency line for sudden vision loss, an eye injury, a chemical splash, new flashes or floaters, or severe eye pain."],
  ["What's the difference between LASIK and SMILE Pro?", "LASIK creates a thin flap in the cornea before reshaping it with a laser. SMILE Pro creates no flap: it removes a small disc of tissue through a small incision, using the ZEISS VISUMAX 800. Which one suits you depends on your prescription, corneal thickness and eye health."],
  ["Is Nethradhama a general clinic or a super speciality eye hospital?", "Nethradhama is a super speciality eye hospital. It has separate subspecialist teams for cataract, refractive surgery, retina, glaucoma, cornea, uvea, children's eyes and oculoplasty."],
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
        <h2 className="text-[clamp(30px,3.9vw,56px)] font-medium! leading-[1.08] tracking-[-.04em]">Answers Patients<br />Actually Need to Know</h2>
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
            <li className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#ebeff4] text-[#126dbf]" aria-hidden="true"><ShieldCheckIcon className="size-4" /></span>
              <span><small className="block text-[14px] text-[#505c73]">Cashless insurance</small><span className="text-[15px] font-medium">30+ Insurers · TPA | CGHS | ESI</span></span>
            </li>
          </ul>
        </div>
      </div>
      <FaqAccordion />
    </section>
  );
}
