"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { BookingLink } from "@/components/shared/interaction-provider";

const cards: { tag: string; image: string; rotate: number; treatment: string }[] = [
  { tag: "Children's eyes & squint", image: "/images/supplied/brown-eye.jpg", rotate: -10, treatment: "Children's Eye Care & Squint" },
  { tag: "Cataract surgery", image: "/images/supplied/eye-examination.jpg", rotate: -5, treatment: "Cataract" },
  { tag: "LASIK & SMILE Pro", image: "/images/supplied/vision-test.jpg", rotate: 0, treatment: "LASIK & Refractive Surgery" },
  { tag: "Retina & diabetic eye care", image: "/images/supplied/eye-scan.jpg", rotate: 5, treatment: "Retina & Uvea" },
  { tag: "Glaucoma care", image: "/images/supplied/digital-eye.jpg", rotate: 10, treatment: "Glaucoma" },
];

export function Treatments() {
  const [slide, setSlide] = useState({ active: 2, direction: 0 });
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  function move(direction: number) {
    setSlide(({ active }) => ({
      active: (active + direction + cards.length) % cards.length,
      direction,
    }));
  }

  useEffect(() => {
    if (paused || hovered || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => move(1), 4200);
    return () => window.clearTimeout(timer);
  }, [slide, paused, hovered]);
  return (
    <section className="relative mt-10 min-h-[850px] overflow-hidden rounded-[40px] bg-[#f1f5fb] px-8 pb-0 pt-20 text-center scroll-mt-6 max-tablet:min-h-[720px] max-tablet:px-5 max-narrow:min-h-0 max-narrow:rounded-[32px] max-narrow:pb-8 max-narrow:pt-14" id="treatments">
      <h2 className="mx-auto max-w-[680px] [font-family:Arial,sans-serif] text-[clamp(30px,3.9vw,56px)] font-semibold leading-[1.08] tracking-[-.04em] text-[#233981]">
        What brings you
        <br />
        to Nethradhama?
      </h2>
      <div className="relative mt-8 flex items-center justify-center gap-2">
        <button
          type="button"
          aria-label="Previous"
          onClick={() => move(-1)}
          className="grid h-8 w-11 place-items-center rounded-full bg-white text-navy transition-transform hover:-translate-y-0.5"
        >
          <ArrowLeftIcon className="size-4 stroke-[2]" />
        </button>
        <button
          type="button"
          aria-label="Next"
          onClick={() => move(1)}
          className="grid h-8 w-11 place-items-center rounded-full bg-orange text-white transition-transform hover:-translate-y-0.5"
        >
          <ArrowRightIcon className="size-4 stroke-[2]" />
        </button>
        <button type="button" onClick={() => setPaused(!paused)} className="sr-only focus:not-sr-only focus:absolute focus:top-full focus:mt-2 focus:rounded-full focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:text-navy">
          {paused ? "Resume autoplay" : "Pause autoplay"}
        </button>
      </div>
      <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocus={() => setHovered(true)} onBlur={() => setHovered(false)} className="relative mx-auto mt-[92px] flex h-[500px] max-w-[1200px] items-start justify-center max-tablet:mt-16 max-narrow:mt-8 max-narrow:h-[320px]">
        {cards.map((card, index) => {
          const offset = (index - slide.active + cards.length + 2) % cards.length - 2;
          const isActive = offset === 0;
          const angle = [-20, -12, -3.5, 4, 13][offset + 2];
          const drop = [94, 15, 0, 23, 82][offset + 2];
          const entering = slide.direction !== 0 && offset === slide.direction * 2;
          return (
            <BookingLink
              key={card.tag}
              treatment={card.treatment}
              className={`absolute block h-[342px] w-[300px] overflow-hidden rounded-[32px] transition-all duration-500 max-tablet:h-[300px] max-tablet:w-[260px] max-narrow:h-[320px] max-narrow:w-[min(100%,280px)] max-narrow:rounded-[24px] max-narrow:transform-none! ${isActive ? "max-narrow:motion-safe:animate-[treatment-card-rise_550ms_ease-out_both]" : "max-narrow:hidden"}`}
              style={{
                transform: `translateX(calc(${offset} * clamp(48px, 16.4vw, 238px))) translateY(calc(${drop} * clamp(.55px, .075vw, 1px))) rotate(${angle}deg)`,
                transitionProperty: entering ? "none" : "transform, filter",
                animation: entering ? "treatment-card-rise 550ms ease-out both" : undefined,
                zIndex: isActive ? 10 : 10 - Math.abs(offset),
                filter: isActive ? "none" : "brightness(.85)",
              }}
            >
              <article className="contents">
                <Image src={card.image} alt="" fill className="object-cover" sizes="(max-width: 619px) 280px, (max-width: 899px) 260px, 300px" />
                <span aria-hidden="true" className="absolute inset-0 bg-[#112744]/15" />
                <span className={`absolute top-4 inline-flex items-center rounded-[16px] border border-white/40 bg-white/20 px-3.5 py-2.5 text-[15px] font-normal text-white backdrop-blur-md max-narrow:text-xs ${offset > 0 ? "right-4" : "left-4"}`}>
                  {card.tag}
                </span>
                {isActive && (
                  <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white text-navy shadow-[0_8px_18px_#10233b24]"><ArrowUpRightIcon className="h-5 w-5 stroke-[1.8]" /></span>
                )}
              </article>
            </BookingLink>
          );
        })}
      </div>
    </section>
  );
}
