import Image from "next/image";
import { ShieldCheckIcon } from "@heroicons/react/24/outline";
import { CountUp } from "@/components/shared/count-up";

export function Numbers() {
  return (
    <section className="my-4 rounded-[40px] bg-linear-to-b from-[#f4f7fc] to-[#e7eef6] px-[clamp(24px,4.7vw,72px)] py-[clamp(40px,6vw,88px)] [font-family:Arial,sans-serif] scroll-mt-6 max-narrow:rounded-[28px] max-narrow:px-4 max-narrow:py-6" id="numbers">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="text-[clamp(34px,3.9vw,56px)] leading-[1.08] tracking-[-.04em] text-[#233981]">Why Patients Choose<br />Nethradhama for Three Decades?</h2>
        <p className="max-w-[420px] text-[16px] leading-[1.5] text-[#4a5a6b]">The right specialist for your condition, care close to home, support from your first visit to your follow-up, 24/7 emergency care and cashless insurance support.</p>
      </div>
      <div className="mt-14 grid grid-cols-4 auto-rows-[minmax(180px,auto)] gap-4 max-narrow:mt-5 max-tablet:grid-cols-2 max-narrow:grid-cols-2 max-narrow:auto-rows-auto max-narrow:gap-2.5">
        <article className="relative row-span-2 min-h-[375px] max-narrow:row-span-1 max-narrow:col-span-2 overflow-hidden rounded-[26px] max-narrow:min-h-[168px]">
          <Image src="/images/home/numbers-medal.jpg" alt="Prof. Dr. Sri Ganesh receiving the APACRS Medal 2025" fill className="object-cover" sizes="(max-width: 900px) 100vw, 25vw" />
        </article>
        <article className="flex flex-col rounded-[26px] bg-white p-[clamp(16px,1.55vw,24px)]">
          <span className="mb-3 self-end rounded-full bg-[#edf0f5] px-3 py-1.5 text-[12px] text-[#526078]">Experience</span>
          <strong className="mt-auto block text-[clamp(32px,3.9vw,60px)] max-narrow:text-[clamp(24px,6vw,32px)] font-medium leading-none tracking-[-.04em] text-[#13458a]"><CountUp value={31} suffix="+" /></strong>
          <p className="mt-3 text-[14px] leading-[1.4] text-[#526078]">Years of Experience</p>
        </article>
        <article className="relative min-h-[120px] overflow-hidden rounded-[26px]">
          <Image src="/images/home/numbers-auscrs.jpg" alt="Nethradhama specialists presenting at AUSCRS" fill className="object-cover" sizes="(max-width: 900px) 100vw, 25vw" />
        </article>
        <article className="flex flex-col rounded-[26px] bg-white p-[clamp(16px,1.55vw,24px)]">
          <span className="mb-3 self-end rounded-full bg-[#edf0f5] px-3 py-1.5 text-[12px] text-[#526078]">Refractive</span>
          <strong className="mt-auto block text-[clamp(32px,3.9vw,60px)] max-narrow:text-[clamp(24px,6vw,32px)] font-medium leading-none tracking-[-.04em] text-[#13458a]"><CountUp value={1} suffix="L+" /></strong>
          <p className="mt-3 text-[14px] leading-[1.4] text-[#526078]">Refractive Surgeries</p>
        </article>
        <article className="flex flex-col justify-center rounded-[26px] bg-orange p-6 text-white">
          <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-white text-orange"><ShieldCheckIcon className="size-5" /></span>
          <strong className="mt-5 block max-w-[230px] text-[20px] max-narrow:text-[15px] font-medium leading-[1.3]">The first NABH-accredited hospital in India</strong>
        </article>
        <article className="flex flex-col rounded-[26px] bg-white p-[clamp(16px,1.55vw,24px)]">
          <span className="mb-3 self-end rounded-full bg-[#edf0f5] px-3 py-1.5 text-[12px] text-[#526078]">Cataract</span>
          <strong className="mt-auto block text-[clamp(32px,3.9vw,60px)] max-narrow:text-[clamp(24px,6vw,32px)] font-medium leading-none tracking-[-.04em] text-[#13458a]"><CountUp value={5} suffix="L+" /></strong>
          <p className="mt-3 text-[14px] leading-[1.4] text-[#526078]">Cataract Surgeries</p>
        </article>
        <article className="flex flex-col rounded-[26px] bg-white p-[clamp(16px,1.55vw,24px)]">
          <span className="mb-3 self-end rounded-full bg-[#edf0f5] px-3 py-1.5 text-[12px] text-[#526078]">Network</span>
          <strong className="mt-auto block text-[clamp(32px,3.9vw,60px)] max-narrow:text-[clamp(24px,6vw,32px)] font-medium leading-none tracking-[-.04em] text-[#13458a]"><CountUp value={8} /></strong>
          <p className="mt-3 text-[14px] leading-[1.4] text-[#526078]">Branches Across Karnataka</p>
        </article>
      </div>
    </section>
  );
}
