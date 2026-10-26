import Image from "next/image";
import { Eyebrow } from "@/components/shared/eyebrow";
import { ContactButton } from "@/components/shared/interaction-provider";
import { arrowButtonClass } from "@/components/shared/arrow-button";

const tags = [
  {
    label: "🏥 30+ Years of Excellence",
    left: "0%",
    top: "15.6%",
    color: "text-navy",
  },
  {
    label: "👁 Cataract Surgery",
    left: "74.2%",
    top: "7.8%",
    color: "text-navy",
  },
  {
    label: "🔬 Retinal Care",
    left: "77.3%",
    top: "40.4%",
    color: "text-[#3a9b7a]",
  },
  {
    label: "✨ Refractive Excellence",
    left: "-3%",
    top: "33.6%",
    color: "text-navy",
  },
];

export function ChairmanMessage() {
  return (
    <section className="bg-cream px-[var(--page-gutter)] py-20 max-narrow:py-12">
      <div className="grid w-full grid-cols-[1fr_1.1fr] items-start gap-16.25 max-tablet:grid-cols-1 max-tablet:gap-20">
        <div className="min-w-0">
          <Eyebrow>Chairman&apos;s Message</Eyebrow>
          <h2 className="mb-6 text-[clamp(23px,3vw,40px)] leading-[1.2] text-navy">
            A Vision for Sight, Built on{" "}
            <span className="text-orange">Trust</span>.
          </h2>
          <p className="mb-4 text-base leading-[1.75] text-[#353535]">
            At Nethradhama, we believe every patient deserves world-class eye
            care with compassion, transparency, and clinical excellence. For
            over three decades, we have stayed true to this promise - protecting
            sight, restoring confidence, and making advanced care accessible to
            every family.
          </p>
          <p className="mb-9 text-base leading-[1.75] text-[#353535]">
            Our team continues to push the boundaries of cataract, refractive,
            and retinal care with the latest technology and patient-first
            protocols.
          </p>
          <div className="mb-9">
            <p className="text-xl leading-tight text-navy">
              Prof. Dr. Sri Ganesh
            </p>
            <p className="text-base text-orange">
              Chairman &amp; MD, Nethradhama Eye Hospital
            </p>
          </div>
          <ContactButton
            className={arrowButtonClass(false)}
            title="Read the Chairman's full message"
          >
            Read Full Message →
          </ContactButton>
        </div>

        <div className="relative mx-auto aspect-[660/643] w-full max-w-165">
          <div className="group absolute inset-y-0 left-[12.1%] w-[75.8%] overflow-hidden rounded-b-[20px] rounded-t-[250px] shadow-[0_18px_42px_#00234520]">
            <Image
              className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.035]"
              src="/images/about/chairman-portrait.webp"
              alt="Prof. Dr. Sri Ganesh, Chairman and Managing Director, Nethradhama Eye Hospital"
              width={500}
              height={583}
              sizes="(max-width: 900px) 70vw, 35vw"
            />
          </div>
          {tags.map(({ label, left, top, color }, index) => (
            <span
              key={label}
              className={`chairman-badge absolute hidden -translate-y-1/2 rounded-full bg-white px-4.5 py-2.5 text-sm font-bold whitespace-nowrap shadow-[0_4px_8px_#00000019] transition-[transform,box-shadow] duration-300 hover:-translate-y-[60%] hover:scale-105 hover:shadow-[0_10px_22px_#00234524] lg:block ${color}`}
              style={{ left, top, animationDelay: `${180 + index * 160}ms` }}
            >
              {label}
            </span>
          ))}
          <div className="chairman-counter absolute -left-[7%] top-[76%] w-50 rounded-2xl bg-white px-4 py-3.5 shadow-[0_6px_12px_#0000001f] transition-[transform,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-[0_16px_30px_#0023452b] max-tablet:left-auto max-tablet:right-0 max-tablet:top-auto max-tablet:bottom-2 max-tablet:w-[62%] max-narrow:px-3.5 max-narrow:py-3">
            <p
              className="chairman-stars text-orange text-base max-narrow:text-sm"
              aria-hidden="true"
            >
              ★★★★★
            </p>
            <p className="mt-1 text-lg text-navy max-narrow:text-base">
              4.9 Rating
            </p>
            <p className="mt-1 text-xs text-[#777] max-narrow:text-[11px]">
              Based on 12,000+ patient reviews
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
