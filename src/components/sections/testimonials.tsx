"use client";

import Image from "next/image";
import { useState } from "react";
import { InfoButton, ContactLinks } from "@/components/shared/interaction-provider";

type VideoCard = { kind: "video"; name: string; caption: string; image: string };
type QuoteCard = { kind: "quote"; name: string; role: string; quote: string };
type Card = VideoCard | QuoteCard;

const columns: Card[][] = [
  [
    { kind: "video", name: "Dr. Mythili Bhat", caption: "Exceptional care and results within a day", image: "/images/home/story-mythili.jpg" },
    { kind: "quote", name: "Manu", role: "Cataract patient", quote: "Would recommend it to all." },
  ],
  [
    { kind: "quote", name: "Manisha Gonugunta", role: "Patient", quote: "Very easy and quick procedure." },
    { kind: "video", name: "Ujwal Chande", caption: "10/10 experience at Nethradhama", image: "/images/home/story-ujwal.jpg" },
  ],
  [
    { kind: "video", name: "Ramya", caption: "Took great care at every step of the procedure", image: "/images/home/story-ramya.jpg" },
    { kind: "quote", name: "Jay Padki", role: "Glaucoma patient", quote: "Well laid process and communication." },
  ],
  [
    { kind: "quote", name: "Ophthalmologist", role: "Ophthalmologist's experience", quote: "The best institute in India today." },
    { kind: "video", name: "Anil", caption: "We feel at safe hands every time we're here!", image: "/images/home/story-anil.jpg" },
  ],
];

function VideoThumb({ card }: { card: VideoCard }) {
  return (
    <InfoButton
      className="group relative block min-h-[320px] w-full overflow-hidden rounded-[18px] text-left"
      title={card.name}
      content={<><p>&quot;{card.caption}&quot; — {card.name}</p><p>The full video testimonial is not embedded on this page yet.</p><ContactLinks /></>}
    >
      <article className="contents">
        <Image src={card.image} alt="" fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="300px" />
        <span className="absolute inset-0 bg-gradient-to-t from-[#06111eee] via-[#06111e55] to-transparent" />
        <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/25 text-2xl text-white backdrop-blur-sm">▷</span>
        <span className="absolute inset-x-0 bottom-0 p-5">
          <b className="block text-[19px] font-extrabold uppercase leading-[1.25] text-orange">{card.caption}</b>
          <small className="mt-2 block text-[13px] font-bold uppercase tracking-[.05em] text-white">{card.name}</small>
        </span>
      </article>
    </InfoButton>
  );
}

function QuoteCard({ card }: { card: QuoteCard }) {
  return (
    <article className="rounded-[18px] bg-white p-6 text-navy shadow-[0_10px_24px_#06234412]">
      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[.08em] text-orange">▷ Video testimonial</span>
      <blockquote className="m-0 mt-4 text-[20px] font-bold leading-[1.3]">&ldquo;{card.quote}&rdquo;</blockquote>
      <footer className="mt-6 flex items-center gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy text-[13px] font-bold text-white" aria-hidden="true">{card.name.charAt(0)}</span>
        <span>
          <b className="block text-[14px]">{card.name}</b>
          <small className="block text-[12px] text-[#6b7a89]">{card.role}</small>
        </span>
      </footer>
    </article>
  );
}

export function Testimonials() {
  const [seed, setSeed] = useState(0);
  return (
    <section className="lg:py-20 py-14 px-[var(--page-gutter)] bg-navy text-white scroll-mt-6" id="stories">
      <div className="text-center">
        <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-[12px] font-bold uppercase tracking-[.08em]">Patient Stories</span>
        <h2 className="mx-auto mt-4 max-w-[720px] text-[clamp(26px,3.2vw,40px)] leading-[1.2]">What Patients Say About Their Care &amp; Experience.</h2>
        <p className="mx-auto mt-3 max-w-[560px] text-[15px] text-[#b9c8d6]">Real patients, shared with their permission. Every eye is different, and so is every experience.</p>
      </div>
      <div key={seed} className="mt-10 grid grid-cols-4 gap-5 max-tablet:grid-cols-2 max-narrow:grid-cols-1">
        {columns.map((column, index) => (
          <div className="grid gap-5" key={index}>
            {column.map((card) => card.kind === "video" ? <VideoThumb card={card} key={card.name} /> : <QuoteCard card={card} key={card.name} />)}
          </div>
        ))}
      </div>
      <div className="mt-10 flex items-center justify-center gap-3">
        <button type="button" aria-label="Shuffle testimonials back" onClick={() => setSeed((value) => value - 1)} className="grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white hover:bg-white/10">←</button>
        <button type="button" aria-label="Shuffle testimonials forward" onClick={() => setSeed((value) => value + 1)} className="grid h-11 w-11 place-items-center rounded-full bg-orange text-white">→</button>
        <a href="https://www.youtube.com/@Nethradhama" target="_blank" rel="noreferrer" className="ml-3 rounded-full bg-white px-5 py-3 text-[14px] font-bold text-navy">Watch on YouTube +</a>
      </div>
    </section>
  );
}
