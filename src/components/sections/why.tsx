import Image from "next/image";
import { CountUp } from "@/components/shared/count-up";

const reasons = [
  ["＋", "Qualified Doctors", "Highly trained ophthalmologists delivering trusted care across every eye specialty."],
  ["⚙", "Modern Equipment", "Advanced diagnostics and surgical technology for precise, safer treatment."],
  ["♧", "Emergency Help", "Prompt support for urgent eye concerns when every moment matters."],
  ["♙", "Individual Approach", "Personalised care plans shaped around your vision, comfort and lifestyle."],
];

const stats = [
  ["♙", <CountUp key="doctors" value={90} suffix="+" />, "Expert Doctors"],
  ["◌", <CountUp key="patients" value={10} suffix="L+" />, "Happy Patients"],
  ["▣", <CountUp key="experience" value={31} suffix="+" />, "Years Experience"],
  ["♧", <CountUp key="awards" value={10} suffix="+" />, "Awards Won"],
];

export function Why() {
  return (
    <section className="relative bg-cream pb-17.5">
      <div className="relative grid grid-cols-2 min-h-[485px] bg-navy text-white max-tablet:grid-cols-1">
        <div className="relative min-h-[485px] overflow-hidden max-narrow:min-h-[340px]">
          <Image src="/images/hero.webp" alt="Nethradhama specialist caring for a patient" fill sizes="(max-width: 900px) 100vw, 50vw" className="object-cover" />
          <span className="absolute inset-0 m-auto grid h-16 w-16 place-items-center rounded-full border-2 border-white bg-[#ffffff18] text-2xl">▷</span>
        </div>
        <div className="relative z-1 -ml-16 flex flex-col justify-center bg-navy px-[clamp(70px,8vw,125px)] py-12 [clip-path:polygon(8%_0,100%_0,100%_100%,0_100%)] max-tablet:ml-0 max-tablet:[clip-path:none] max-tablet:px-[var(--page-gutter)] max-narrow:px-5">
          <p className="mb-5 flex items-center gap-3 text-[14px] font-bold uppercase tracking-[.08em] text-orange"><span className="h-0.5 w-5 bg-orange" /> Why choose</p>
          <h2 className="mb-4 text-[clamp(30px,3vw,43px)] leading-[1.15]">Great Reasons For People<br />Choose Nethradhama</h2>
          <p className="mb-6 max-w-[620px] text-[16px] leading-[1.7] text-[#c4d2df]">For more than three decades, Nethradhama has combined clinical expertise, compassionate care and advanced technology to protect every patient&apos;s sight.</p>
          <div className="grid grid-cols-2 gap-x-10 gap-y-6 max-narrow:grid-cols-1">
            {reasons.map(([icon, title, copy]) => <article key={title} className="grid grid-cols-[20px_1fr] gap-x-2">
              <span className="text-xl leading-none">{icon}</span><b className="text-[17px]">{title}</b>
              <p className="col-start-2 mb-0 mt-2 text-[15px] leading-[1.55] text-[#c3d1de]">{copy}</p>
            </article>)}
          </div>
        </div>
      </div>
      <div className="relative z-2 mx-auto -mt-12 grid w-[min(1060px,calc(100%-48px))] grid-cols-4 rounded-[18px] bg-orange px-7 py-7 text-white shadow-[0_14px_30px_#172c3f25] max-tablet:grid-cols-2 max-narrow:w-[calc(100%-40px)] max-narrow:grid-cols-1 max-narrow:gap-5">
        {stats.map(([icon, value, label]) => <div className="flex items-center justify-center gap-5 border-r border-[#ffffff30] last:border-0 max-tablet:border-0" key={String(label)}>
          <span className="text-4xl font-normal">{icon}</span><strong className="text-[35px] leading-none">{value}<small className="mt-1.5 block text-[12px] font-normal">{label}</small></strong>
        </div>)}
      </div>
    </section>
  );
}
