"use client";

import { useEffect, useRef, useState } from "react";
import { useInteractions } from "@/components/shared/interaction-provider";

type VideoStory = {
  name: string;
  thumbnail: string;
  youtubeId: string;
};

const stories: VideoStory[] = [
  { name: "Patient testimonial 1", thumbnail: "https://nethradhama.org/wp-content/uploads/2023/07/Testimonila-Thumnail5.png", youtubeId: "9RWhqr_hYoA" },
  { name: "Patient testimonial 2", thumbnail: "https://nethradhama.org/wp-content/uploads/2023/07/Testimonila-Thumnail4.png", youtubeId: "-BIseCNh5Lc" },
  { name: "Patient testimonial 3", thumbnail: "https://nethradhama.org/wp-content/uploads/2023/07/Testimonila-Thumnail3.png", youtubeId: "iDFesi9IEb0" },
  { name: "Patient testimonial 4", thumbnail: "https://nethradhama.org/wp-content/uploads/2023/07/MicrosoftTeams-image-2023-07-10T110119.247.png", youtubeId: "_2U-PBEemsY" },
  { name: "Patient testimonial 5", thumbnail: "https://nethradhama.org/wp-content/uploads/2023/07/MicrosoftTeams-image-2023-07-10T110317.920.jpg", youtubeId: "of3G__p4JKs" },
  { name: "Patient testimonial 6", thumbnail: "https://nethradhama.org/wp-content/uploads/2023/07/Testimonila-Thumnail2.png", youtubeId: "WxEqUyXYtSM" },
  { name: "Patient testimonial 7", thumbnail: "https://nethradhama.org/wp-content/uploads/2023/07/Testimonila-Thumnail1.png", youtubeId: "8Z8ftD25yDE" },
  { name: "Patient testimonial 8", thumbnail: "https://nethradhama.org/wp-content/uploads/2023/07/Testimonila-Thumnail6.png", youtubeId: "fQkq4y6rIME" },
];

export function Testimonials() {
  const [active, setActive] = useState(0);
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
    const updateMotion = () => setReducedMotion(motion.matches);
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
    if (reducedMotion || hovered || focused || !visible || !inView) return;
    const timer = setInterval(() => setActive((current) => (current + 1) % stories.length), 2000);
    return () => clearInterval(timer);
  }, [reducedMotion, hovered, focused, visible, inView]);
  const move = (direction: number) => setActive((current) => (current + direction + stories.length) % stories.length);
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
            const hidden = mobile ? offset !== 0 : offset >= 3;
            return (
              <article
                key={`${active}-${story.name}`}
                hidden={hidden}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${stories.length}: ${story.name}`}
                className={`animate-slide-appear motion-reduce:animate-none relative flex min-h-[465px] flex-col overflow-hidden rounded-[18px] border-3 border-white bg-cover bg-center text-ink max-tablet:min-h-[440px] max-narrow:min-h-[450px] ${hidden ? "hidden" : ""}`}
                style={{ backgroundImage: `url(${story.thumbnail})` }}
              >
                <button type="button" className="block absolute inset-0 w-full border-0 rounded-[inherit] bg-[#001a3433] cursor-pointer [@media(hover:hover)]:hover:bg-[#001a3414]" aria-label={`Play ${story.name}`} onClick={() => open({ title: story.name, content: <div className="overflow-hidden rounded-[14px] bg-black"><iframe className="block aspect-video w-full" src={`https://www.youtube-nocookie.com/embed/${story.youtubeId}?autoplay=1&rel=0`} title={story.name} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div> })}>
                  <span className="absolute inset-0 m-auto grid h-16 w-16 place-items-center rounded-full bg-[#ffffff55] text-3xl text-white backdrop-blur-sm">▷</span>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
