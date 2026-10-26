import Image from "next/image";
import { Eyebrow } from "@/components/shared/eyebrow";
import { ArrowButton } from "@/components/shared/arrow-button";

const trustBadges = ["NABH Accredited", "30+ Years of Care", "30+ Insurers"];

export function AboutHero() {
  return (
    <section
      className="relative overflow-hidden bg-ice px-[var(--page-gutter)] pt-[51px] pb-[131px] max-narrow:py-12"
      aria-labelledby="about-hero-title"
    >
      <Image
        src="/images/about/hero-banner.webp"
        alt=""
        fill
        priority
        aria-hidden="true"
        className="object-cover object-right"
        sizes="100vw"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-ice via-ice/85 to-transparent max-narrow:from-ice max-narrow:via-ice/95 max-narrow:to-ice/45"
      />
      <div className="relative z-1 max-w-170">
        <Eyebrow>Our Story</Eyebrow>
        <h1
          id="about-hero-title"
          className="mb-7 text-[clamp(32px,4vw,45px)] leading-[1.14] text-navy"
        >
          Karnataka&apos;s Trusted
          <br />
          <span className="text-orange">Eye Care Partner</span> Since 1994
        </h1>
        <p className="mb-9 max-w-170 text-base leading-[1.7] text-[#555c62]">
          Nethradhama Super Speciality Eye Hospital is a network of eye
          hospitals in Karnataka, where teams of eye specialists treat
          cataract, refractive errors, retinal disease, glaucoma, corneal and
          uveal conditions, children&apos;s eye problems and oculoplastic
          conditions. Our insurance desk supports cashless claims for eligible
          policies.
        </p>
        <div className="mb-9 flex flex-wrap items-center gap-4">
          <ArrowButton href="#about-intro">Learn more</ArrowButton>
          <ArrowButton light href="#about-doctors">
            Meet our specialists
          </ArrowButton>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          {trustBadges.map((label) => (
            <li
              key={label}
              className="flex items-center gap-2 text-base font-bold text-navy"
            >
              <span className="grid h-4.5 w-4.5 shrink-0 place-items-center rounded-[9px] bg-navy text-white">
                <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M8.333 2.5 3.75 7.083 1.667 5" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
