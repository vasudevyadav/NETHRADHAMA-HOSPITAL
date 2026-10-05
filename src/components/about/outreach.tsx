import Image from "next/image";
import { Eyebrow } from "@/components/shared/eyebrow";
import { ContactButton } from "@/components/shared/interaction-provider";
import { arrowButtonClass } from "@/components/shared/arrow-button";

export function Outreach() {
  return (
    <section className="px-[var(--page-gutter)] py-20 max-narrow:py-12">
      <div className="grid w-full grid-cols-[1.4fr_1fr] items-center gap-16 max-tablet:grid-cols-1 max-tablet:gap-10">
        <div className="grid grid-cols-[1.35fr_1fr] grid-rows-2 gap-4 max-narrow:grid-cols-1 max-narrow:grid-rows-none">
          <article className="group row-span-2 flex flex-col overflow-hidden rounded-2xl border border-[#e2e8ee] bg-navy shadow-[0_8px_32px_#06234419] transition-[transform,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-[0_20px_42px_#0023452b] max-narrow:row-span-1">
            <div className="relative h-70 max-narrow:h-50">
              <Image
                src="/images/about/outreach-shraddha.webp"
                alt="Ophthalmologist examining a patient at Shraddha Eye Care Trust"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                sizes="(max-width: 620px) 100vw, 400px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/35 to-transparent" />
            </div>
            <div className="flex shrink-0 flex-col items-start gap-3.5 px-7 pt-6 pb-7">
              <p className="text-[28px] leading-[1.2] text-orange">Shraddha Eye Care Trust</p>
              <p className="text-lg leading-[1.65] text-white">
                A non-profit initiative serving the community since 2003,
                providing high-quality eye care, surgeries, and medicines
                free of cost to underserved patients.
              </p>
              <span className="rounded-full bg-[#fff3ec] px-3.5 py-1.5 text-[13px] font-bold text-orange">
                Free Eye Care
              </span>
            </div>
          </article>

          <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#8a8a8c] bg-white shadow-[0_8px_32px_#06234419] transition-[transform,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-[0_20px_42px_#0023452b]">
            <div className="relative aspect-[16/8]">
              <Image
                src="/images/about/outreach-nerdseyeview.webp"
                alt="Close-up of an eye during practitioner training"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                sizes="(max-width: 620px) 50vw, 280px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/25 to-transparent" />
            </div>
            <div className="flex shrink-0 flex-col gap-2 px-4.5 pt-4 pb-4.5">
              <b className="text-[22px] leading-[1.2] text-navy">Nerds Eye View</b>
              <p className="text-base leading-[1.3] text-[#4a6070]">
                Hands-on training for young practitioners, providing
                real-world eye care skills under experienced professionals.
              </p>
            </div>
          </article>

          <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#1e1e1fc7] bg-white shadow-[0_8px_32px_#06234419] transition-[transform,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-[0_20px_42px_#0023452b]">
            <div className="relative aspect-[16/8]">
              <Image
                src="/images/about/outreach-optometry.webp"
                alt="Optometry students in a classroom training session"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                sizes="(max-width: 620px) 50vw, 280px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/25 to-transparent" />
            </div>
            <div className="flex shrink-0 flex-col gap-2 px-4.5 pt-4 pb-4.5">
              <b className="text-[22px] leading-[1.2] text-navy">School of Optometry</b>
              <p className="text-base leading-[1.3] text-[#4a6070]">
                NSO provides world-class optometry education with expert
                faculty, practical training, and industry-ready skills.
              </p>
            </div>
          </article>
        </div>

        <div className="min-w-0">
          <Eyebrow>Community Outreach</Eyebrow>
          <h2 className="mb-6 text-[clamp(23px,3vw,40px)] leading-[1.2] text-navy">
            Our Educational &amp; Community <span className="text-orange">Outreach</span>
          </h2>
          <p className="mb-8 text-base leading-[1.75] text-[#555c62]">
            At Nethradhama, we are dedicated to creating a beneficial
            influence on our community that goes beyond providing outstanding
            eye care services. We believe in giving back to society by
            participating in various social initiatives that promote
            education, healthcare, and social welfare programs.
          </p>
          <ContactButton
            className={arrowButtonClass(true)}
            title="Nethradhama community initiatives"
          >
            Explore Our Initiatives →
          </ContactButton>
        </div>
      </div>
    </section>
  );
}
