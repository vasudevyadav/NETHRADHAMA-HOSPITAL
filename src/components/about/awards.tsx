"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/shared/eyebrow";
import { ContactButton } from "@/components/shared/interaction-provider";
import { arrowButtonClass } from "@/components/shared/arrow-button";

const tabs = ["All Awards", "Quality Awards", "Prestigious Awards", "International Awards"];

const featuredAwards = [
  {
    badge: "Mirchi",
    badgeTop: "TOP B2B",
    badgeBottom: "SEASON 2",
    title: "Mirchi Business Class Awards, Season 2",
    category: "Quality Awards",
    year: "2024",
  },
  {
    badge: "ISA",
    badgeTop: "NATIONAL",
    badgeBottom: "JAIPUR",
    title: "ISA Jaipur National Award",
    category: "International Awards",
    year: "2024",
  },
  {
    badge: "Best",
    badgeTop: "QUALTECH",
    badgeBottom: "PRESENTER",
    title: "Best Presenter Award",
    category: "Prestigious Awards",
    year: "2023",
  },
  {
    badge: "Finalist",
    badgeTop: "QUALTECH",
    badgeBottom: "PRIZE",
    title: "QualTech Prize Finalist",
    category: "Quality Awards",
    year: "2023",
  },
];

const smallAwards: [string, string, string, string][] = [
  ["ISA\nNATL", "ISA Jaipur National Award", "ISACON 2024", "2024"],
  ["QUAL\nTECH", "Best Presenter Award", "QualTech Prize", "2023"],
  ["QUAL\nTECH", "QualTech Prize FINALIST", "Quality Awards", "2023"],
];

export function Awards() {
  const [active, setActive] = useState(tabs[0]);
  const [awardIndex, setAwardIndex] = useState(0);
  const featured = featuredAwards[awardIndex];

  function changeAward(direction: -1 | 1) {
    setAwardIndex((current) =>
      (current + direction + featuredAwards.length) % featuredAwards.length,
    );
  }

  return (
    <section className="px-[var(--page-gutter)] py-14 max-narrow:py-10">
      <div className="mx-auto max-w-190 text-center">
        <Eyebrow className="justify-center">A Legacy of Excellence</Eyebrow>
        <h2 className="mb-6 text-[clamp(23px,3vw,40px)] leading-[1.2] text-navy">
          Awards &amp; <span className="text-orange">Recognition</span>
        </h2>
        <div
          className="flex items-center justify-center gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-narrow:-mx-[var(--page-gutter)] max-narrow:justify-start max-narrow:px-[var(--page-gutter)]"
          role="tablist"
          aria-label="Award categories"
        >
          {tabs.map((tab) => (
            <button
              type="button"
              key={tab}
              role="tab"
              aria-selected={active === tab}
              onClick={() => {
                setActive(tab);
                if (tab !== tabs[0]) {
                  const match = featuredAwards.findIndex(
                    (award) => award.category === tab,
                  );
                  if (match >= 0) setAwardIndex(match);
                }
              }}
              className="shrink-0 rounded-full bg-white px-6 py-2.5 text-[15px] text-[#6b7280] shadow-[0_4px_6px_#00000014] transition-[transform,background-color,color,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_8px_18px_#00234520] aria-selected:bg-[#1f256a] aria-selected:font-semibold aria-selected:text-white"
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-14 grid grid-cols-[.72fr_.95fr_.83fr] items-center gap-8 max-wide:gap-6 max-tablet:mt-9 max-tablet:grid-cols-2 max-tablet:items-start max-tablet:justify-items-center max-narrow:grid-cols-1">
        <div className="max-w-65 max-tablet:order-2 max-tablet:self-center max-tablet:text-center max-narrow:order-2">
          <h3 className="mb-4 text-[28px] leading-[1.25] text-navy">
            We&apos;ve Got Great Awards
          </h3>
          <p className="mb-5 text-base leading-[1.6] text-[#555c62]">
            Recognized by leading institutions, these awards reflect our
            commitment to healthcare excellence and innovation across India
            and abroad.
          </p>
          <ContactButton className={arrowButtonClass(false)} title="Nethradhama awards">
            View All Awards →
          </ContactButton>
        </div>

        <div
          key={featured.title}
          className="group w-full max-w-85 animate-slide-appear overflow-hidden rounded-2xl bg-white shadow-[0_8px_16px_#0000001a] transition-[transform,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-[0_18px_38px_#00234529] max-tablet:order-1"
        >
          <div className="flex h-55 flex-col items-center justify-center bg-[#f7f8fc]">
            <div className="flex h-30 w-30 flex-col items-center justify-center rounded-2xl bg-[#1f256a] text-center shadow-[0_4px_8px_#1f256a40] transition-transform duration-500 group-hover:rotate-[-3deg] group-hover:scale-105">
              <span className="text-[11px] font-semibold tracking-[1px] text-[#d4af37] uppercase">
                {featured.badgeTop}
              </span>
              <span className="text-[22px] font-bold text-white">{featured.badge}</span>
              <span className="text-[10px] text-white/60">{featured.badgeBottom}</span>
            </div>
          </div>
          <div className="flex flex-col gap-2 bg-gradient-to-b from-[#023f85] to-[#983d01] px-7 pt-6 pb-7 text-white">
            <p className="text-2xl leading-[1.3] font-bold">{featured.title}</p>
            <p className="text-sm font-medium tracking-[1px] uppercase">{featured.category}</p>
            <p className="text-lg font-bold">{featured.year}</p>
          </div>
        </div>

        <div className="flex w-full max-w-75 flex-col gap-4 max-tablet:order-3 max-tablet:col-span-2 max-tablet:max-w-none max-tablet:flex-row max-tablet:overflow-x-auto max-tablet:pb-2 max-tablet:[scrollbar-width:none] max-tablet:[&::-webkit-scrollbar]:hidden max-narrow:col-span-1 max-narrow:-mx-[var(--page-gutter)] max-narrow:w-[calc(100%+2*var(--page-gutter))] max-narrow:px-[var(--page-gutter)]">
          {smallAwards.map(([badge, title, series, year]) => (
            <article
              key={title}
              className="flex min-w-65 flex-1 snap-center items-center gap-4 rounded-[14px] bg-white p-4 shadow-[0_4px_7px_#00000021] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_8px_18px_#00234524]"
            >
              <span className="grid h-13 w-13 shrink-0 place-items-center whitespace-pre-line rounded-[10px] bg-[#1f256a] text-center text-[8px] font-bold text-white">
                {badge}
              </span>
              <div className="min-w-0">
                <b className="block text-[15px] leading-[1.45] text-navy">{title}</b>
                <span className="mt-1 block text-xs font-medium tracking-[1px] text-[#6b7280] uppercase">
                  {series}
                </span>
                <span className="mt-0.5 block text-sm font-bold text-orange">{year}</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-12 flex items-center justify-center gap-3">
        <button
          type="button"
          aria-label="Previous award"
          onClick={() => changeAward(-1)}
          className="grid h-11 w-11 place-items-center rounded-full bg-ice text-navy transition-[transform,background-color,color] duration-300 hover:-translate-x-1 hover:bg-navy hover:text-white"
        >
          ←
        </button>
        <div className="flex items-center gap-1.5" aria-label={`Award ${awardIndex + 1} of ${featuredAwards.length}`}>
          {featuredAwards.map((award, index) => (
            <button
              type="button"
              key={award.title}
              aria-label={`Show award ${index + 1}`}
              aria-current={awardIndex === index ? "true" : undefined}
              onClick={() => setAwardIndex(index)}
              className={`rounded-full transition-[width,background-color] duration-300 ${awardIndex === index ? "h-2.5 w-5 bg-[#1f256a]" : "h-2 w-2 bg-[#d8dbe6] hover:bg-orange"}`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next award"
          onClick={() => changeAward(1)}
          className="grid h-11 w-11 place-items-center rounded-full bg-[#1f256a] text-white transition-[transform,background-color] duration-300 hover:translate-x-1 hover:bg-orange"
        >
          →
        </button>
      </div>
    </section>
  );
}
