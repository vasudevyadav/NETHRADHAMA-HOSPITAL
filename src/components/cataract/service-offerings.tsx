"use client";

import Image from "next/image";
import { useState } from "react";

const tabs = ["Types of Cataract", "Benefits", "Cataract Diagnosis"];

const benefits = [
  "Nsectetur cing elit",
  "Suspe ndisse suscipit sagittis leo",
  "Entum estibulum dignissim posuere",
  "Lorem Ipsum on the tend to repeat",
];

export function ServiceOfferings() {
  const [active, setActive] = useState(1);
  return (
    <section className="bg-navy px-[var(--page-gutter)] py-20 max-narrow:py-12">
      <div className="mx-auto grid max-w-300 grid-cols-[1fr_1fr] items-center gap-16 max-tablet:grid-cols-1">
        <div className="relative h-162.5 overflow-hidden rounded-xl max-tablet:h-110 max-narrow:h-80">
          <Image
            src="/images/cataract/service-patient.jpg"
            alt="Patient trying on new eyeglasses"
            fill
            className="object-cover"
            sizes="(min-width: 900px) 35vw, 90vw"
          />
          <button
            type="button"
            aria-label="Play video"
            className="absolute bottom-0 right-0 size-30 max-tablet:size-24 max-narrow:size-20"
          >
            <Image src="/images/cataract/icon-play-video.svg" alt="" fill aria-hidden="true" />
          </button>
        </div>
        <div>
          <h2 className="mb-7 text-[clamp(28px,3.2vw,42px)] leading-[1.15] text-white">
            Explore <span className="text-orange">Our Service</span> Offerings!
          </h2>
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {tabs.map((tab, index) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActive(index)}
                className={`relative overflow-hidden rounded-md px-5 py-3 text-sm font-bold transition-colors ${
                  active === index
                    ? "bg-orange text-white"
                    : "bg-[#f0f1f5] text-[#272831] before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-orange"
                }`}
              >
                {tab}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-3">
              <span className="size-2.5 shrink-0 rounded-full bg-orange" aria-hidden="true" />
              <button
                type="button"
                aria-label="Next service"
                onClick={() => setActive((prev) => (prev + 1) % tabs.length)}
                className="grid size-10 shrink-0 place-items-center rounded-full border border-navy bg-white text-lg font-semibold text-navy"
              >
                →
              </button>
            </div>
          </div>
          <p className="mb-6 text-lg leading-[1.35] text-[#f6f6f6]">
            The only way to get rid of cataracts is through a cataract
            operation. After the surgery, you may notice that your vision
            has become sharper, see colours better, and you are not bothered
            by bright lights. In some cases, one of the benefits of this
            procedure is that you may no longer need to rely on glasses for
            reading or watching television.
          </p>
          <div className="mb-10 flex items-center gap-6">
            <div className="relative size-33 shrink-0 overflow-hidden rounded-full">
              <Image
                src="/images/cataract/service-family.jpg"
                alt="Happy family after eye care treatment"
                fill
                className="object-cover"
                sizes="132px"
              />
            </div>
            <ul className="flex flex-col gap-2.5">
              {benefits.map((item) => (
                <li key={item} className="flex items-center gap-4 text-[17px] font-bold text-white">
                  <Image src="/images/cataract/icon-checkmark.svg" alt="" width={18} height={18} aria-hidden="true" className="shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-center gap-6">
            <Image src="/images/cataract/icon-hospital-user.svg" alt="" width={64} height={56} aria-hidden="true" />
            <div>
              <p className="text-[32px] font-bold leading-tight text-orange">2,86,700+</p>
              <p className="text-base text-white">Happy patients in 30+ years</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
