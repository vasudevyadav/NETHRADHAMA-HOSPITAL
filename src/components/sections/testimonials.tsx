"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useInteractions } from "@/components/shared/interaction-provider";

const stories = [
  { name: "Ramesh K.", age: "62 years", title: "I'm so glad I chose Nethradhama", text: "Approaching 60, I was worried about my cataract surgery. Nethradhama made the entire process seamless—from consultation to post-surgery care. The doctors explained everything clearly and I felt supported at every step. My vision is better than I imagined.", face: "/images/patient-ramesh.webp" },
  { name: "Priya S.", age: "45 years", video: true },
  { name: "Suresh M.", age: "38 years", title: "If you care about your eyes, Nethradhama is a no-brainer", text: "I am beyond impressed with my LASIK experience. The technology they use, the way results were explained, and the follow-up care were all outstanding. I now see clearly without glasses for the first time in 20 years.", face: "/images/patient-suresh.webp" },
];

export function Testimonials() {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [visible, setVisible] = useState(true);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const { open } = useInteractions();
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => { setReducedMotion(motion.matches); if (motion.matches) setAutoplay(false); };
    updateMotion();
    motion.addEventListener("change", updateMotion);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .2 });
    if (container.current) observer.observe(container.current);
    const media = matchMedia("(width < 900px)");
    const update = () => setMobile(media.matches);
    update(); media.addEventListener("change", update);
    const visibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", visibility);
    return () => { observer.disconnect(); motion.removeEventListener("change", updateMotion); media.removeEventListener("change", update); document.removeEventListener("visibilitychange", visibility); };
  }, []);
  useEffect(() => {
    if (!autoplay || reducedMotion || hovered || focused || !visible || !inView) return;
    const timer = setInterval(() => setActive((current) => (current + 1) % stories.length), 5000);
    return () => clearInterval(timer);
  }, [autoplay, reducedMotion, hovered, focused, visible, inView]);
  const move = (direction: number) => { setAutoplay(false); setActive((current) => (current + direction + stories.length) % stories.length); };
  return (
    <section className="lg:pt-19 pt-10 lg:pb-23 pb-12 px-[var(--page-gutter)] bg-navy text-white scroll-mt-6" id="stories">
      <div
        ref={container}
        className="[&_.stories-grid]:touch-pan-y"
        role="region"
        aria-roledescription="carousel"
        aria-label="Patient testimonials"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setFocused(false); }}
        onKeyDown={(event) => { if (event.altKey || event.ctrlKey || event.metaKey) return; if (event.key === "ArrowRight") { event.preventDefault(); move(1); } if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); } }}
      >
        <div className="flex justify-between items-center gap-7.5 max-tablet:flex-wrap">
          <div className="min-w-0"><h2 className="text-[clamp(30px,2.6vw,38px)]">What Patients Say About Their Care &amp; Experience.</h2></div>
          <div className="flex gap-3 text-[26px]">
            <button type="button" aria-label="Previous testimonial" onClick={() => move(-1)} className="grid place-items-center w-11.5 h-11.5 border border-[#eaf2f9] rounded-full text-white bg-transparent text-[25px] [@media(hover:hover)]:hover:bg-orange [@media(hover:hover)]:hover:border-orange max-narrow:w-11 max-narrow:h-11">←</button>
            <button type="button" aria-label="Next testimonial" onClick={() => move(1)} className="grid place-items-center w-11.5 h-11.5 border border-[#eaf2f9] rounded-full text-white bg-transparent text-[25px] [@media(hover:hover)]:hover:bg-orange [@media(hover:hover)]:hover:border-orange max-narrow:w-11 max-narrow:h-11">→</button>
          </div>
        </div>
        <div
          className="stories-grid grid grid-cols-3 gap-5 mt-10.5 max-tablet:grid-cols-1 max-tablet:max-w-[600px] max-tablet:mx-auto max-narrow:min-h-[420px] max-narrow:mt-7"
          onTouchStart={(event) => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
          onTouchCancel={() => { touchStart.current = null; }}
          onTouchEnd={(event) => { if (!touchStart.current) return; const dx = event.changedTouches[0].clientX - touchStart.current.x; const dy = event.changedTouches[0].clientY - touchStart.current.y; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1); touchStart.current = null; }}
        >
          {stories.map((_, offset) => {
            const index = (active + offset) % stories.length;
            const story = stories[index];
            const hidden = mobile && offset !== 0;
            return (
              <article
                key={`${active}-${story.name}`}
                hidden={hidden}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${stories.length}: ${story.name}`}
                className={`animate-slide-appear motion-reduce:animate-none flex flex-col min-h-[410px] p-7 rounded-[18px] text-ink max-narrow:p-6.5 max-narrow:min-h-[340px] ${hidden ? "hidden" : ""} ${story.video ? "relative border-3 border-white bg-[url('/images/patient-story.webp')] bg-center bg-cover max-narrow:bg-contain max-narrow:bg-no-repeat max-narrow:bg-navy-deep max-narrow:min-h-[420px]" : "bg-white"}`}
              >
                {story.video ? (
                  <button type="button" className="block absolute inset-0 w-full border-0 rounded-[inherit] bg-transparent cursor-pointer [@media(hover:hover)]:hover:bg-[#ffffff10]" aria-label="Open Priya's video preview" onClick={() => open({ title: "Priya S. — video preview", content: <><Image className="block mx-auto mb-5 w-auto h-[min(45dvh,380px)] max-w-full object-contain rounded-[14px]" src="/images/patient-story.webp" alt="Priya's patient story preview" width={538} height={568} /><p>The testimonial video is not available yet. This is the supplied preview image.</p></> })}>
                    <span className="absolute inset-0 m-auto grid h-16 w-16 place-items-center rounded-full bg-[#ffffff55] text-3xl text-white backdrop-blur-sm">▷</span>
                    <span className="absolute bottom-5 left-5 text-left text-white"><b className="block text-[17px]">Priya S.</b><small className="text-[13px]">45 years</small></span>
                  </button>
                ) : (
                  <>
                    <b className="text-orange text-[22px] tracking-[2px]" aria-label="5 out of 5 stars">★★★★★</b>
                    <h3 className="mt-6.5 mb-6 text-[21px] leading-[1.25] max-narrow:text-lg">{story.title}</h3>
                    <p className="text-base leading-[1.5] text-[#5e6d82] max-tablet:text-sm max-narrow:text-base">{story.text}</p>
                    <footer className="flex items-center gap-2.75 mt-auto pt-7.5">
                      <span className="w-11.25 h-11.25 rounded-full bg-cover" style={{ backgroundImage: `url(${story.face})` }} />
                      <b className="text-base">{story.name}<small className="block text-[#7e8796] text-[13px] font-normal mt-1">{story.age}</small></b>
                    </footer>
                  </>
                )}
              </article>
            );
          })}
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <span className="text-sm text-white/75" aria-live={autoplay ? "off" : "polite"}>Showing testimonial {active + 1} of {stories.length}</span>
          <button type="button" aria-pressed={autoplay && !reducedMotion} disabled={reducedMotion} onClick={() => setAutoplay((playing) => !playing)} className="rounded-full border border-white/50 px-4 py-2 text-sm hover:bg-white/10 disabled:opacity-50 disabled:cursor-default">
            {autoplay && !reducedMotion ? "Pause slideshow" : "Play slideshow"}
          </button>
        </div>
      </div>
    </section>
  );
}
