"use client";

import { useEffect, useRef, useState } from "react";

const milestones = [
  {
    tag: "Founded",
    position: "above",
    eyebrow: "Est. Jayanagar, Bengaluru",
    big: "1994",
    title: "Nethradhama Founded",
    copy: "Serving patients with a singular vision for world-class eye care.",
  },
  {
    tag: "NABH Accreditation",
    position: "below",
    eyebrow: "Quality Accreditation",
    big: "NABH",
    title: "First Accredited Eye Hospital",
    copy: "First NABH-accredited eye hospital in India.",
  },
  {
    tag: "Pioneering Innovation",
    position: "above",
    eyebrow: "Pioneering Innovation",
    big: "1st",
    title: "Cutting-Edge Technology",
    copy: "National & global installations of advanced surgical systems.",
  },
  {
    tag: "Landmark Anniversary",
    position: "below",
    eyebrow: "Landmark Anniversary",
    big: "30+",
    title: "Years of Eye Care Excellence",
    copy: "Decades of specialist-led, patient-first care.",
  },
  {
    tag: "Highest Recognition",
    position: "above",
    eyebrow: "Highest Recognition",
    big: "60+",
    title: "National & International Awards",
    copy: "Recognised for clinical excellence across India and globally.",
  },
] as const;

function MilestoneCopy({
  milestone,
}: {
  milestone: (typeof milestones)[number];
}) {
  return (
    <div className="flex w-50 flex-col items-center gap-1 text-center">
      <p className="text-[13px] text-[#afc0d3]">{milestone.eyebrow}</p>
      <p className="text-[44px] leading-none text-orange">{milestone.big}</p>
      <p className="text-[15px] font-bold leading-[1.3] text-white">
        {milestone.title}
      </p>
      <p className="text-[13px] leading-[1.4] text-[#afc0d3]">
        {milestone.copy}
      </p>
    </div>
  );
}

function DesktopTimeline({
  active,
  onAdvance,
}: {
  active: number;
  onAdvance: () => void;
}) {
  return (
    <div className="relative mt-16 hidden h-100 lg:block">
      <div className="absolute inset-x-0 top-1/2 h-px bg-white/15" />
      <div
        className="absolute left-0 top-1/2 h-px bg-[linear-gradient(90deg,transparent,#fe6601_12%,#fe6601)] transition-[width] duration-700 ease-out"
        style={{ width: `${((active + 1) / milestones.length) * 100}%` }}
      />
      <div className="absolute inset-0 grid grid-cols-5">
        {milestones.map((milestone, index) => {
          const reached = index <= active;
          return (
            <div
              key={milestone.title}
              className={`relative flex flex-col items-center transition-[opacity,transform] duration-700 ${reached ? "translate-y-0 opacity-100" : "translate-y-3 opacity-35"}`}
            >
              {milestone.position === "above" ? (
                <>
                  <div className="absolute bottom-[calc(50%+34px)] mb-2">
                    <MilestoneCopy milestone={milestone} />
                  </div>
                  <span className="absolute bottom-1/2 h-8.5 w-0.5 bg-[#fe660155]" />
                </>
              ) : (
                <span className="absolute top-1/2 h-8.5 w-0.5 bg-[#fe660155]" />
              )}
              <span
                className={`absolute top-1/2 h-6 w-6 -translate-y-1/2 rounded-full border-4 border-navy transition-[background-color,box-shadow,transform] duration-500 ${reached ? "scale-100 bg-orange shadow-[0_0_0_6px_#fe660133]" : "scale-75 bg-[#506176] shadow-none"}`}
              />
              {milestone.position === "above" ? (
                <span className="absolute top-[calc(50%+34px)] mt-2 rounded bg-orange px-3 py-1.25 text-[13px] text-white whitespace-nowrap">
                  {milestone.tag}
                </span>
              ) : (
                <>
                  <span className="absolute bottom-[calc(50%+34px)] mb-2 rounded bg-orange px-3 py-1.25 text-[13px] text-white whitespace-nowrap">
                    {milestone.tag}
                  </span>
                  <div className="absolute top-[calc(50%+34px)] mt-2">
                    <MilestoneCopy milestone={milestone} />
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
      <button
        type="button"
        onClick={onAdvance}
        className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 rounded-full bg-orange px-5 py-2.5 text-[15px] font-bold text-white shadow-[0_8px_10px_#fe660140] transition-[transform,box-shadow] duration-300 hover:translate-x-[55%] hover:-translate-y-1/2 hover:shadow-[0_12px_22px_#fe660166]"
      >
        Next →
      </button>
    </div>
  );
}

function MobileTimeline() {
  return (
    <div className="lg:hidden">
      <p className="mt-7 mb-3 text-right text-xs font-bold uppercase tracking-[.12em] text-[#afc0d3]">
        Swipe to explore →
      </p>
      <ol data-auto-slide className="-mx-[var(--page-gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--page-gutter)] pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {milestones.map((milestone, index) => (
          <li
            key={milestone.title}
            className="relative flex min-h-55 w-[min(82vw,360px)] shrink-0 snap-center gap-4 rounded-2xl border border-white/10 bg-[#ffffff0d] p-5 pl-6 first:snap-start last:snap-end"
          >
            <span className="absolute top-5 left-3 h-6 w-6 rounded-full border-4 border-navy bg-orange" />
            <div className="min-w-0 pl-5">
              <span className="mb-2 inline-block rounded bg-orange px-3 py-1.25 text-[12px] text-white">
                {`0${index + 1} · ${milestone.tag}`}
              </span>
              <p className="text-[13px] text-[#afc0d3]">{milestone.eyebrow}</p>
              <p className="text-[36px] leading-none text-orange">
                {milestone.big}
              </p>
              <p className="mt-1.5 text-[15px] font-bold text-white">
                {milestone.title}
              </p>
              <p className="mt-1 text-[13px] leading-[1.4] text-[#afc0d3]">
                {milestone.copy}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Milestones() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActive(milestones.length - 1);
      return;
    }
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setActive(0);
        timer = window.setInterval(() => {
          setActive((current) => {
            if (current >= milestones.length - 1) {
              window.clearInterval(timer);
              return current;
            }
            return current + 1;
          });
        }, 650);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="our-journey"
      className="relative overflow-hidden bg-[url('/images/about/milestones-bg.webp')] bg-cover bg-center px-[var(--page-gutter)] py-12 text-white max-narrow:py-10"
    >
      <div className="absolute inset-0 bg-[linear-gradient(152deg,#020b18f5_25%,#0a1f33ee_50%,#020b18f5_75%)]" />
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 top-[22%] select-none text-[420px] leading-none font-bold text-white/5 max-tablet:hidden"
      >
        30
      </p>
      <div className="relative z-1">
        <div className="mx-auto max-w-190 text-center">
          <p className="mb-3 flex items-center justify-center gap-3 text-[18px] font-bold uppercase tracking-[.16em] text-orange">
            <span className="h-px w-7 bg-current" />
            Our Journey
            <span className="h-px w-7 bg-current" />
          </p>
          <h2 className="mb-4 text-[clamp(23px,3vw,40px)] leading-[1.15] text-white">
            Three Decades of <span className="text-orange">Milestones</span>
          </h2>
          <p className="text-base leading-[1.5] text-[#afc0d3]">
            From a founding vision in 1994 to national recognition - a story
            built on trust and innovation.
          </p>
        </div>

        <DesktopTimeline
          active={active}
          onAdvance={() =>
            setActive((current) => (current + 1) % milestones.length)
          }
        />
        <MobileTimeline />
      </div>
    </section>
  );
}
