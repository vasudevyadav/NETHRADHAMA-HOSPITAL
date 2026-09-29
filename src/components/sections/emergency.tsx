import Image from "next/image";
import { Eyebrow } from "@/components/shared/eyebrow";

export function Emergency() {
  return (
    <section className="grid grid-cols-[.35fr_1.5fr_.7fr] items-center gap-16.25 bg-orange text-white py-9 px-[var(--page-gutter)] scroll-mt-6 max-tablet:grid-cols-[100px_1fr] max-tablet:gap-6.25 max-narrow:flex max-narrow:flex-col max-narrow:items-start" id="emergency">
      <Image className="w-35 h-auto max-tablet:w-25 max-narrow:w-27.5" src="/images/emergency.webp" alt="" width={193} height={169} />
      <div>
        <Eyebrow className="text-white! mb-4.5!">Urgent eye care</Eyebrow>
        <h2 className="text-[30px] mb-4">A Sudden Eye Problem Should Not Wait.</h2>
        <p className="text-base leading-[1.75] mb-0">For an eye injury, sudden loss of vision, severe pain or another urgent concern, call the emergency eye-care line. For routine symptoms, book a regular appointment.</p>
      </div>
      <div className="max-tablet:col-span-full max-tablet:flex max-tablet:gap-4 max-narrow:w-full max-narrow:flex-col">
        <a className="block px-3.5 py-5 rounded-full bg-white text-[#c3450a] text-center font-bold text-[17px] whitespace-nowrap transition-transform duration-200 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-[0_8px_18px_#00244320] motion-reduce:transition-none max-wide:text-sm max-tablet:flex-1 max-narrow:text-base" href="tel:+919845195898">☎ &nbsp; +91 98451 95898</a>
        <a className="block px-3.5 py-5 rounded-full bg-navy text-white border border-white text-center font-bold text-[17px] whitespace-nowrap mt-3 transition-transform duration-200 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-[0_8px_18px_#00244320] motion-reduce:transition-none max-wide:text-sm max-tablet:flex-1 max-tablet:mt-0 max-narrow:text-base" href="#appointment">▣ &nbsp; Book Routine Care</a>
      </div>
    </section>
  );
}
