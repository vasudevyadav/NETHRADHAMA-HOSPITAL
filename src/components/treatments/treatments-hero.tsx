import Image from "next/image";
import { Eyebrow } from "@/components/shared/eyebrow";

export function TreatmentsHero() {
  return (
    <section
      className="relative h-[675px] overflow-hidden bg-ice px-[var(--page-gutter)] pt-[116px] pb-20 max-tablet:h-[560px] max-tablet:pt-20 max-narrow:h-auto max-narrow:py-12"
      aria-labelledby="treatments-hero-title"
    >
      <Image
        src="/images/treatments/hero-banner.jpg"
        alt=""
        fill
        priority
        aria-hidden="true"
        className="object-cover object-right"
        sizes="100vw"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-ice via-ice/90 to-transparent max-narrow:from-ice max-narrow:via-ice/95 max-narrow:to-ice/45"
      />
      <div className="relative z-1 max-w-170">
        <Eyebrow>Our Story</Eyebrow>
        <h1
          id="treatments-hero-title"
          className="mb-7 text-[clamp(32px,4vw,45px)] leading-[1.05] text-navy"
        >
          <span className="block">Transforming eye care</span>
          <span className="block text-orange">in Karnataka.</span>
        </h1>
        <p className="mb-9 max-w-170 text-base leading-[1.7] text-[#555c62]">
          Nethradhama is your trusted eye care partner — from routine eye
          exams to advanced cataract, retina, glaucoma and vision correction
          surgeries, our specialists are here for you.
        </p>
        <a
          href="#about-treatments"
          className="inline-flex items-center gap-2.5 rounded-full bg-navy py-[14px] pl-[14px] pr-6 text-[15px] font-bold text-white shadow-[0_12px_14px_#7c5ce840] transition-transform duration-200 [@media(hover:hover)]:hover:-translate-y-0.5 active:translate-y-px motion-reduce:transition-none"
        >
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-[14px] bg-white/15">
            <svg aria-hidden="true" width="10" height="12" viewBox="0 0 10 12" fill="none">
              <path d="M0 0 10 6 0 12Z" fill="white" />
            </svg>
          </span>
          Explore Services
        </a>
      </div>
      <div className="absolute right-[6%] bottom-[128px] z-1 flex items-center gap-3 rounded-full border border-white/25 bg-white/20 py-3 pl-3 pr-5 shadow-[0_4px_20px_#00000020] backdrop-blur-[8px] max-tablet:hidden">
        <div className="flex items-center">
          <Image
            src="/images/treatments/hero-avatar-doctor.jpg"
            alt=""
            width={44}
            height={44}
            className="-mr-2.5 size-11 shrink-0 rounded-full border-2 border-white object-cover"
          />
          <Image
            src="/images/treatments/hero-avatar-patient.jpg"
            alt=""
            width={44}
            height={44}
            className="size-11 shrink-0 rounded-full border-2 border-white object-cover"
          />
        </div>
        <div className="flex flex-col gap-0.5">
          <p className="text-[13px] font-bold text-white">Welcome to Nethradhama</p>
          <p className="text-xs text-white/80">We are open 24/7 at your service.</p>
        </div>
      </div>
    </section>
  );
}
