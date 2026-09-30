"use client";

import { useRef, useState, type ReactNode } from "react";
import { CountUp } from "@/components/shared/count-up";

function LineIcon({ children, size = 24, className = "" }: { children: ReactNode; size?: number; className?: string }) {
  return <svg aria-hidden="true" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{children}</svg>;
}

const icons = {
  plus: <LineIcon><path d="M12 5v14M5 12h14" /></LineIcon>,
  equipment: <LineIcon><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21H9.6v-.1A1.7 1.7 0 0 0 8 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 3.6 15a1.7 1.7 0 0 0-1.6-1H2V10h.1A1.7 1.7 0 0 0 3.6 8a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 8 3.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V2h4v.1A1.7 1.7 0 0 0 15 3.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 20.4 8a1.7 1.7 0 0 0 1.5 1.6h.1v4h-.1a1.7 1.7 0 0 0-1.5 1.4Z" /></LineIcon>,
  phone: <LineIcon><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z" /></LineIcon>,
  person: <LineIcon><circle cx="12" cy="7" r="3" /><path d="M6 21v-2a6 6 0 0 1 12 0v2" /></LineIcon>,
  smile: <LineIcon size={48}><circle cx="12" cy="12" r="9" /><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" /></LineIcon>,
  calendar: <LineIcon size={48}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /><circle cx="15.5" cy="15.5" r="3.5" /><path d="M15.5 13.5v2l1.2.8" /></LineIcon>,
  award: <LineIcon size={48}><circle cx="12" cy="8" r="6" /><path d="m8.5 13-1 9 4.5-3 4.5 3-1-9" /></LineIcon>,
};

const reasons = [
  [icons.plus, "NABH Accredited", "First eye hospital in India to receive NABH accreditation in 2008."],
  [icons.equipment, "Vision Correction Options", "LASIK, SMILE Pro, PRK and more, matched to your eyes."],
  [icons.phone, "24/7 Emergency Care", "For chemical splashes, injuries or sudden loss of vision."],
  [icons.person, "Cashless Insurance Support", "Cashless and reimbursement claims for eligible policies, subject to insurer or TPA approval."],
];

const stats = [
  [icons.calendar, <CountUp key="experience" value={31} suffix="+" />, "Years of Experience"],
  [<LineIcon size={48} key="cataract"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3" /></LineIcon>, <CountUp key="cataract" value={5} suffix="L+" />, "Cataract Surgeries"],
  [icons.smile, <CountUp key="refractive" value={1} suffix="L+" />, "Refractive Surgeries"],
  [icons.award, <CountUp key="branches" value={8} />, "Branches Across Karnataka"],
];

export function Why() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const playVideo = async () => {
    if (!video.current) return;
    try { await video.current.play(); setPlaying(true); } catch { video.current.controls = true; }
  };
  return (
    <section className="relative bg-cream lg:pb-14 pb-4">
      <div className="relative grid grid-cols-2 min-h-[485px] bg-navy text-white max-tablet:grid-cols-1">
        <div className="relative min-h-[485px] overflow-hidden bg-black max-narrow:min-h-[340px]">
          <video ref={video} className="absolute inset-0 h-full w-full object-cover" poster="/images/hero.webp" preload="metadata" playsInline controls={playing} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)}>
            <source src="/demo-eye-care.mp4" type="video/mp4" />
          </video>
          {!playing && <button type="button" onClick={playVideo} aria-label="Play demo video" className="absolute inset-0 m-auto grid h-20 w-20 place-items-center rounded-full border-[3px] border-white bg-[#ffffff18] text-white shadow-[0_6px_24px_#0004] backdrop-blur-[2px] transition-transform [@media(hover:hover)]:hover:scale-105">
            <svg aria-hidden="true" width="33" height="38" viewBox="0 0 33 38" fill="none"><path d="M31 19 2 36V2l29 17Z" stroke="currentColor" strokeWidth="2" /></svg>
          </button>}
        </div>
        <div className="relative z-1 -ml-16 flex flex-col justify-center bg-navy px-[clamp(70px,8vw,125px)] py-12 [clip-path:polygon(8%_0,100%_0,100%_100%,0_100%)] max-tablet:ml-0 max-tablet:[clip-path:none] max-tablet:px-[var(--page-gutter)] max-narrow:px-5">
          <p className="mb-5 flex items-center gap-3 text-[14px] font-bold uppercase tracking-[.08em] text-orange"><span className="h-0.5 w-5 bg-orange" /> Why Nethradhama</p>
          <h2 className="mb-4 text-[clamp(30px,3vw,43px)] leading-[1.15]">Why We Are The Best Eye<br />Hospital In Bangalore?</h2>
          <p className="mb-6 max-w-[620px] text-[16px] leading-[1.7] text-[#c4d2df]">Accreditation, home-grown innovation, and a genuine choice of technology—these are the reasons patients trust Nethradhama for cataract, LASIK and every stage of eye care in between.</p>
          <div className="grid grid-cols-2 gap-x-10 gap-y-6 max-narrow:grid-cols-1">
            {reasons.map(([icon, title, copy]) => <article key={String(title)} className="grid grid-cols-[24px_1fr] gap-x-3">
              <span className="text-white">{icon}</span><b className="text-[17px]">{title}</b>
              <p className="col-start-2 mt-2 text-[15px] leading-[1.55] text-[#c3d1de] lg:mb-0 mb-6">{copy}</p>
            </article>)}
          </div>
        </div>
      </div>
      <div className="relative z-2 mx-auto -mt-12 grid w-[min(1060px,calc(100%-48px))] grid-cols-4 rounded-[18px] bg-orange px-7 py-7 text-white shadow-[0_14px_30px_#172c3f25] max-tablet:grid-cols-2 max-narrow:w-[calc(100%-40px)] max-narrow:gap-0 max-narrow:px-3 max-narrow:py-4">
        {stats.map(([icon, value, label]) => <div className="flex items-center justify-center gap-5 border-r border-[#ffffff45] last:border-0 max-tablet:border-0 max-narrow:min-w-0 max-narrow:justify-start max-narrow:gap-2.5 max-narrow:px-2 max-narrow:py-3" key={String(label)}>
          <span className="grid shrink-0 place-items-center max-narrow:[&_svg]:h-8 max-narrow:[&_svg]:w-8">{icon}</span><strong className="text-[35px] leading-none max-narrow:text-[27px]">{value}<small className="mt-1.5 block text-[13px] font-normal max-narrow:text-[10px] max-narrow:leading-[1.2]">{label}</small></strong>
        </div>)}
      </div>
    </section>
  );
}
