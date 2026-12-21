"use client";

import Image from "next/image";
import { ArrowLeftIcon, ArrowRightIcon, PlayIcon, PlusIcon } from "@heroicons/react/24/solid";
import { useState } from "react";
import { InfoButton } from "@/components/shared/interaction-provider";

type VideoCard = { kind: "video"; name: string; caption: string; image: string; videoUrl?: string };
type QuoteCard = { kind: "quote"; name: string; role: string; quote: string };
export type Card = VideoCard | QuoteCard;

const YOUTUBE_CHANNEL = "https://www.youtube.com/user/nethradhama";

const columns: Card[][] = [
  [
    { kind: "video", name: "Dr. Mythili Bhat", caption: "Exceptional care and results within a day", image: "/images/home/story-mythili.jpg", videoUrl: "https://www.youtube.com/shorts/wg23rsWxrI0" },
    { kind: "quote", name: "Manu", role: "Cataract patient", quote: "Would recommend it to all." },
  ],
  [
    { kind: "quote", name: "Manisha Gonugunta", role: "Patient", quote: "Very easy and quick procedure." },
    { kind: "video", name: "Ujwal Chande", caption: "10/10 experience at Nethradhama", image: "/images/home/story-ujwal.jpg", videoUrl: "https://www.youtube.com/shorts/TfWgW2IPfYI" },
  ],
  [
    { kind: "video", name: "Ramya", caption: "Took great care at every step of the procedure", image: "/images/home/story-ramya.jpg", videoUrl: "https://www.youtube.com/shorts/d1nF8dZw7E8" },
    { kind: "quote", name: "Jay Padki", role: "Glaucoma patient", quote: "Well laid process and communication." },
  ],
  [
    { kind: "quote", name: "Ophthalmologist", role: "Ophthalmologist's experience", quote: "The best institute in India today." },
    { kind: "video", name: "Anil", caption: "We feel at safe hands every time we're here!", image: "/images/home/story-anil.jpg", videoUrl: "https://www.youtube.com/shorts/a9w6-8kKLaA" },
  ],
];

function getYouTubeEmbed(source: string) {
  const url = new URL(source);
  const parts = url.pathname.split("/");
  const host = url.hostname.replace(/^www\./, "");
  const id = host === "youtu.be"
    ? parts[1]
    : ["youtube.com", "m.youtube.com", "youtube-nocookie.com"].includes(host)
      ? url.searchParams.get("v") ?? (["shorts", "embed", "live"].includes(parts[1]) ? parts[2] : "")
      : "";
  return id && /^[\w-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1` : null;
}

function TestimonialPlayer({ card }: { card: VideoCard }) {
  if (!card.videoUrl) {
    return (
      <div className="mt-4 space-y-3">
        <p>{card.caption}</p>
        <p>Video is currently unavailable.</p>
      </div>
    );
  }

  const embed = getYouTubeEmbed(card.videoUrl);
  return embed ? (
    <iframe
      className={`block bg-black ${card.videoUrl.includes("/shorts/") ? "aspect-[9/16] w-[min(calc(100vw-32px),calc(min(85dvh,760px)*9/16))]" : "aspect-video w-[min(960px,calc(100vw-32px))]"}`}
      src={embed}
      title={`${card.name} video testimonial`}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
    />
  ) : (
    <video aria-label={`${card.name} video testimonial`} src={card.videoUrl} controls autoPlay playsInline className="block max-h-[85dvh] max-w-[calc(100vw-32px)] bg-black" />
  );
}

function VideoThumb({ card }: { card: VideoCard }) {
  const hasDesignedPoster = card.image.startsWith("/images/home/story-");
  const className = "group relative block h-full w-full overflow-hidden rounded-[24px] bg-[#171d4a] text-left";
  const thumb = (
      <span className="contents">
        {card.image && <Image src={card.image} alt="" fill unoptimized={card.image.startsWith("https://")} className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 619px) 90vw, (max-width: 899px) 45vw, 25vw" />}
        {hasDesignedPoster ? <span className="sr-only">View testimonial from {card.name}</span> : <>
        <span className="absolute inset-0 bg-gradient-to-t from-[#111647]/80 via-[#141950]/35 to-[#141950]/30" />
        <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/25 text-2xl text-white backdrop-blur-sm"><PlayIcon aria-hidden="true" className="size-3" /></span>
        <span className="absolute inset-x-0 bottom-0 p-5">
          <b className="block line-clamp-4 wrap-anywhere text-[19px] font-extrabold uppercase leading-[1.25] text-orange">{card.caption}</b>
          <small className="mt-2 block truncate text-[13px] font-bold uppercase tracking-[.05em] text-white">{card.name}</small>
        </span>
        </>}
      </span>
  );
  // Without a specific video, send the patient to the Nethradhama YouTube channel.
  if (!card.videoUrl) {
    return (
      <a href={YOUTUBE_CHANNEL} target="_blank" rel="noreferrer" className={className} aria-label={`Watch ${card.name}'s story on YouTube`}>
        {thumb}
      </a>
    );
  }
  return (
    <InfoButton className={className} title={`${card.name} video testimonial`} variant="video" content={<TestimonialPlayer card={card} />}>
      {thumb}
    </InfoButton>
  );
}

function QuoteCard({ card }: { card: QuoteCard }) {
  return (
    <article className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#dbe1ea] bg-white p-[clamp(16px,1.8vw,26px)]">
      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[.06em] text-orange"><PlayIcon aria-hidden="true" className="size-4 rounded-full bg-orange p-1 text-white" /> Video testimonial</span>
      <blockquote title={card.quote} className="m-0 mt-4 line-clamp-4 wrap-anywhere text-[clamp(18px,1.65vw,24px)] font-medium leading-[1.28] tracking-[-.02em]">&ldquo;{card.quote}&rdquo;</blockquote>
      <footer className="mt-auto flex items-center gap-3 pt-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy text-[13px] font-bold text-white" aria-hidden="true">{card.name.charAt(0)}</span>
        <span className="min-w-0">
          <b className="block truncate text-[14px] font-medium">{card.name}</b>
          <small className="block truncate text-[12px] text-[#505c73]">{card.role}</small>
        </span>
      </footer>
    </article>
  );
}

export function Testimonials({ stories = [] }: { stories?: Card[] }) {
  const [page, setPage] = useState(0);
  const videos = stories.filter((card) => card.kind === "video");
  const quotes = stories.filter((card) => card.kind === "quote");
  const pageCount = Math.max(1, Math.ceil(Math.max(videos.length, quotes.length) / 4));
  const visibleColumns = columns.map((column, index) =>
    column.map((fallback) => (fallback.kind === "video" ? videos : quotes)[page * 4 + index] ?? fallback),
  );

  return (
    <section className="my-4 rounded-[40px] bg-linear-to-b from-[#f4f7fc] to-[#e7eef6] px-[5.1%] py-[clamp(32px,4.2vw,64px)] font-[system-ui,sans-serif] text-[#243675] scroll-mt-6 max-narrow:rounded-[28px]" id="stories">
      <div className="text-center">
        <span className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-[12px]">Patient Stories</span>
        <h2 className="mx-auto mt-4 max-w-[760px] text-[clamp(28px,3.65vw,54px)] font-medium! leading-[1.1] tracking-[-.035em]">What Patients Say About <br className="max-narrow:hidden" />Their Care &amp; Experience</h2>
        <p className="mx-auto mt-3.5 max-w-[550px] text-[clamp(14px,1.15vw,16px)] leading-[1.55] text-[#505c73]">Real patients, shared with their permission. Every eye is different, and so is every experience.</p>
      </div>
      <div data-no-scroll-reveal className="mt-9 grid grid-cols-4 gap-6 max-narrow:mt-7 max-[1099px]:grid-cols-2 max-narrow:grid-flow-col max-narrow:grid-cols-none max-narrow:auto-cols-[88%] max-narrow:snap-x max-narrow:snap-mandatory max-narrow:gap-3 max-narrow:overflow-x-auto max-narrow:overscroll-x-contain max-narrow:pb-3 max-narrow:[&>div>div]:snap-start">
        {visibleColumns.map((column, index) => (
          <div className="grid min-w-0 gap-6 max-narrow:contents" key={index}>
            {column.map((card) => (
              <div key={card.kind} className={`max-narrow:h-[clamp(320px,103vw,400px)] ${card.kind === "video" ? "h-[clamp(350px,36vw,523px)]" : "h-[300px]"}`}>
                {card.kind === "video" ? <VideoThumb card={card} /> : <QuoteCard card={card} />}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
        <button type="button" aria-label="Previous testimonials" disabled={pageCount === 1} onClick={() => setPage((page + pageCount - 1) % pageCount)} className="grid h-8 w-11 place-items-center rounded-full bg-white disabled:opacity-50"><ArrowLeftIcon className="size-4" /></button>
        <button type="button" aria-label="Next testimonials" disabled={pageCount === 1} onClick={() => setPage((page + 1) % pageCount)} className="grid h-8 w-11 place-items-center rounded-full bg-orange text-white disabled:opacity-50"><ArrowRightIcon className="size-4" /></button>
        <a href={YOUTUBE_CHANNEL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full bg-[#233981] py-1.5 pl-5 pr-1.5 text-[13px] text-white">
          Watch on YouTube <span className="grid size-8 place-items-center rounded-full bg-white text-[#233981]"><PlusIcon aria-hidden="true" className="size-4" /></span>
        </a>
      </div>
    </section>
  );
}
