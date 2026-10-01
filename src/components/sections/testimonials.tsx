"use client";

import { useEffect, useRef, useState } from "react";
import { useInteractions } from "@/components/shared/interaction-provider";

type VideoStory = {
  name: string;
  thumbnail: string;
  youtubeId: string;
};

type GoogleReview = {
  name: string;
  review: string;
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

const reviews: GoogleReview[] = [
  {
    name: "Akash kumbhar",
    review:
      "The staff is excellent, with a very helpful and friendly nature. The facility is clean, and the staff is easy to talk to. They have the best surgical equipment and highly experienced nurses, along with the best doctors for cataract surgery in the operating theater. Additionally, Bhavya (staff member) did an outstanding job with my claim approval. She is very experienced in her work. Thank you.",
  },
  {
    name: "Halima Simin",
    review:
      "I recently got LASIK done at Nethradhama and am extremely pleased with the service. The staff is very polite and prompt. Scans and surgery included, I was in and out within an hour with everything explained in detail. Really impressive.",
  },
  {
    name: "Syamlal M",
    review:
      "Had a good experience at Nethradhama Eye Hospital, Indiranagar. My right eye had been disturbed for two days. Dr. Rakshitha J. Vaishnav examined my eye carefully and removed the small foreign particles safely. The treatment was quick and professional, and I felt much more comfortable afterward. The staff were also helpful and polite. Overall, I’m satisfied with the care I received and would recommend the hospital for eye-related treatment.",
  },
  {
    name: "Kumar A",
    review:
      "I had approached Nethradhama for a cataract issue. Right from the first day the doctors and staff were very helpful. Dr. Savi did my surgery. He was very supportive and induced a sense of comfort in me before, during and after surgery. Overall, I am happy I chose Nethradhama to restore my vision and confidence.",
  },
  {
    name: "Ranjith N Menon",
    review:
      "I had been here for my mom’s cataract surgery. From the start till the final consultation everything went smoothly. Both eyes underwent cataract surgery by Dr. Roopashree and the supporting staff were knowledgeable and friendly in every aspect.",
  },
  {
    name: "sunil deshpande",
    review:
      "Had a really great experience at Nethradhama Whitefield recently. My mother-in-law and father-in-law both underwent cataract surgery here, and one of them had retina surgery as well. It was a seamless and hassle-free experience. The availability of expert professionals, Dr. Renu and Dr. Anargh, and the courteous staff was the highlight. The hospital is also conveniently reachable from Nallur Halli metro station.",
  },
  {
    name: "Shekar Gowda",
    review:
      "We recently visited Nethradhama Eye Hospital Rajajinagar for cataract lens surgery for my father. The entire process was smooth and well-managed. The staff were courteous, responsive, and demonstrated a high level of professionalism. We are very satisfied with the care provided.",
  },
  {
    name: "Ashok Kumar",
    review:
      "Very patient friendly. I went for my 6-year-old daughter. The staff and doctor were very sweet and treated my child with a lot of empathy, as she was sick with fever too. We consulted with Dr. Sneha, who gave a very detailed explanation of the diagnosis. Overall, a very good experience.",
  },
  {
    name: "naresh kumar Banisetty",
    review:
      "Had an excellent experience at Nethradhama Yelahanka for cataract surgery on both eyes for my mother. The staff were incredibly supportive and responsive throughout the entire process. A special thanks to Dr. Sadhwini, who explained the procedure neatly and clearly outlined exactly why the surgery was necessary. My mother is very comfortable now. Highly recommended for professional and patient-centric eye care.",
  },
  {
    name: "Shashank Shashi",
    review:
      "For the best results and good eye LASIK services, you must visit the centre. The staff is friendly before and after LASIK. If anyone wants to go for LASIK surgery and has eye problems, they should visit Nethradhama LASIK Centre Davanagere.",
  },
];

const slideCount = Math.max(stories.length, reviews.length);

export function Testimonials() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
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
    const visibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", visibility);
    return () => { observer.disconnect(); motion.removeEventListener("change", updateMotion); document.removeEventListener("visibilitychange", visibility); };
  }, []);
  useEffect(() => {
    if (reducedMotion || hovered || focused || !visible || !inView) return;
    const timer = setInterval(() => setActive((current) => (current + 1) % slideCount), 2000);
    return () => clearInterval(timer);
  }, [reducedMotion, hovered, focused, visible, inView]);
  const move = (direction: number) => setActive((current) => (current + direction + slideCount) % slideCount);
  const review = reviews[active % reviews.length];
  const story = stories[active % stories.length];
  const nextReview = reviews[(active + 1) % reviews.length];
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
          className="stories-grid grid grid-cols-3 gap-5 mt-10.5 max-tablet:grid-cols-2 max-tablet:max-w-[900px] max-tablet:mx-auto max-narrow:grid-cols-1 max-narrow:max-w-[600px] max-narrow:mt-7"
          onTouchStart={(event) => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
          onTouchCancel={() => { touchStart.current = null; }}
          onTouchEnd={(event) => { if (!touchStart.current) return; const dx = event.changedTouches[0].clientX - touchStart.current.x; const dy = event.changedTouches[0].clientY - touchStart.current.y; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1); touchStart.current = null; }}
        >
          <article
            key={`review-${active}-${review.name}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`Google review ${active + 1} of ${slideCount} by ${review.name}`}
            className="animate-slide-appear motion-reduce:animate-none flex min-h-[500px] flex-col rounded-[18px] border-3 border-white bg-white p-[clamp(20px,2vw,32px)] text-navy shadow-[0_20px_45px_#00162d45] max-narrow:min-h-0 max-narrow:p-6"
          >
            <div className="mb-8 flex items-center justify-between gap-4">
              <span className="rounded-full bg-[#eef4f8] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-navy">
                Google Review
              </span>
              <span className="text-[22px] tracking-[0.08em] text-[#f6ad00]" aria-label="5 out of 5 stars">
                ★★★★★
              </span>
            </div>
            <blockquote className="m-0 flex-1 text-[clamp(14px,1.15vw,18px)] leading-[1.6] text-[#29415a]">
              “{review.review}”
            </blockquote>
            <footer className="mt-8 flex items-center gap-4 border-t border-[#dce5ec] pt-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-orange text-lg font-bold text-white" aria-hidden="true">
                {review.name.charAt(0).toUpperCase()}
              </span>
              <div>
                <strong className="block text-lg">{review.name}</strong>
                <small className="text-[#6c7c8d]">Verified Google review</small>
              </div>
            </footer>
          </article>
          <article
            key={`video-${active}-${story.name}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`Video testimonial ${active + 1} of ${slideCount}: ${story.name}`}
            className="animate-slide-appear motion-reduce:animate-none relative flex min-h-[500px] flex-col overflow-hidden rounded-[18px] border-3 border-white bg-cover bg-center text-ink max-tablet:min-h-[500px] max-narrow:min-h-[450px]"
            style={{ backgroundImage: `url(${story.thumbnail})` }}
          >
            <button type="button" className="block absolute inset-0 w-full border-0 rounded-[inherit] bg-[#001a3433] cursor-pointer [@media(hover:hover)]:hover:bg-[#001a3414]" aria-label={`Play ${story.name}`} onClick={() => open({ title: story.name, content: <div className="overflow-hidden rounded-[14px] bg-black"><iframe className="block aspect-video w-full" src={`https://www.youtube-nocookie.com/embed/${story.youtubeId}?autoplay=1&rel=0`} title={story.name} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div> })}>
              <span className="absolute inset-0 m-auto grid h-16 w-16 place-items-center rounded-full bg-[#ffffff55] text-3xl text-white backdrop-blur-sm">▷</span>
            </button>
          </article>
          <article
            key={`review-${active + 1}-${nextReview.name}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`Google review ${((active + 1) % slideCount) + 1} of ${slideCount} by ${nextReview.name}`}
            className="animate-slide-appear motion-reduce:animate-none flex min-h-[500px] flex-col rounded-[18px] border-3 border-white bg-white p-[clamp(20px,2vw,32px)] text-navy shadow-[0_20px_45px_#00162d45] max-narrow:hidden"
          >
            <div className="mb-8 flex items-center justify-between gap-3">
              <span className="rounded-full bg-[#eef4f8] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-navy">
                Google Review
              </span>
              <span className="text-[19px] tracking-[0.04em] text-[#f6ad00]" aria-label="5 out of 5 stars">
                ★★★★★
              </span>
            </div>
            <blockquote className="m-0 flex-1 text-[clamp(14px,1.15vw,18px)] leading-[1.6] text-[#29415a]">
              “{nextReview.review}”
            </blockquote>
            <footer className="mt-8 flex items-center gap-4 border-t border-[#dce5ec] pt-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-orange text-lg font-bold text-white" aria-hidden="true">
                {nextReview.name.charAt(0).toUpperCase()}
              </span>
              <div>
                <strong className="block text-lg">{nextReview.name}</strong>
                <small className="text-[#6c7c8d]">Verified Google review</small>
              </div>
            </footer>
          </article>
        </div>
      </div>
    </section>
  );
}
