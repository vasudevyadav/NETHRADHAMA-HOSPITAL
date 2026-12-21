"use client";

import Image from "next/image";
import { ArrowLeftIcon, ArrowRightIcon, PlayIcon, PlusIcon, StarIcon } from "@heroicons/react/24/solid";
import { useState } from "react";
import { InfoButton } from "@/components/shared/interaction-provider";

type VideoCard = { kind: "video"; name: string; caption: string; image: string; videoUrl?: string };
type QuoteCard = { kind: "quote"; name: string; role: string; quote: string };
export type Card = VideoCard | QuoteCard;

const YOUTUBE_CHANNEL = "https://www.youtube.com/user/nethradhama";

// Patient reviews from the "Nethradhama Lasik Center Reviews" sheet, by centre.
const reviews: QuoteCard[] = [
  { kind: "quote", name: "Swaroop Suthar", role: "Whitefield", quote: "I had a wonderful experience with my SMILE LASIK treatment at Nethradhama Hospital under the care of Dr. Janki Bhayani. From the initial consultation to the procedure and post-treatment care, everything was handled very smoothly and professionally. Dr. Janki Bhayani was extremely supportive, attentive, and made sure everything went perfectly at every step. Her care and guidance gave me a lot of confidence throughout the process. I am very satisfied with my overall experience and the treatment. My vision is gradually improving, and I'm looking forward to experiencing the full results. A big thank you to Dr. Janki Bhayani and the entire team at Nethradhama Hospital for making this such a positive experience. Highly recommended!" },
  { kind: "quote", name: "Imran Basha", role: "Indiranagar", quote: "Visited Nethradhama for my father's cataract surgery under CGHS. Dr. Hemanth Kumar Sir provided excellent treatment and care. All the staff members were very polite and humble. Special thanks to Sherly Madam (Counsellor) and Nalini Madam (Insurance Wing) for their excellent support with the CGHS claim and billing process. Overall, we had a very pleasant experience. Highly appreciate the professionalism, care and support provided by the entire team. Thank you!" },
  { kind: "quote", name: "Harish Sharma", role: "Jayanagar", quote: "An amazing experience with Dr. Russel. His eye for detail is immaculate. No one ever explained my wife's situation in a way that he did. Highly recommend the hospital and the doctor. The support staff has been excellent too. Keep up the magnificent work 👍🙏" },
  { kind: "quote", name: "Priya EV", role: "Mangaluru", quote: "Had a fantastic LASIK experience at Nethradhama Lasik Center, Mangalore. Dr. Sripati Kamath was extremely professional and made the entire process smooth and stress-free. The staff were friendly, helpful, and well-organized. I'm thrilled with my clear vision — highly recommend Dr. Kamath and team!" },
  { kind: "quote", name: "Mahesha Nagalapura", role: "Mysuru", quote: "Very well known speciality eye hospital in heart of Mysore city. Doctors and entire team from nurses to security guard are very polite, helpful and courteous. All the information about the patients are discussed with the family members in a transparent manner. Wish the entire team more for their dedication and fame." },
  { kind: "quote", name: "Girish H.M", role: "Davangere", quote: "Recently visited Nethradhama Lasik center for an Lasik, and my experience was excellent. Mr Naveen was very professional, patient, and thorough in his examination. He took the time to explain everything clearly, which made me feel comfortable and well-informed about my eye health. The clinic is well-maintained, with a smooth process and friendly staff. I highly recommend Nethradhama for anyone looking for quality Lasik surgery!" },
  { kind: "quote", name: "Sunita N", role: "Rajajinagar", quote: "My mother had some issues with eye redness and eye lid swelling. Dr Soumya Krishna treated her with patience. Recommend Nethradhama for eye issues." },
  { kind: "quote", name: "M Praveen", role: "Yelahanka", quote: "We visited for my child's eye checkup and had a great experience. The receptionist was very polite, and our consultations with Dr. Preeti and Dr. Sneha were thorough and helpful." },
  { kind: "quote", name: "Sricharan B", role: "Jayanagar", quote: "Had a wonderful experience with Dr. Manjushree. Very professional, patient, and approachable. Took the time to understand my concerns, explained everything clearly, and made sure I was comfortable throughout the consultation. The examination was thorough, and the advice provided was very helpful. The staff were also friendly and welcoming. Highly recommend for anyone looking for a good and reliable eye specialist!" },
  { kind: "quote", name: "B S Hemanth Kumar", role: "Indiranagar", quote: "Consulted Dr. Hemanth Kumar K for cataract for my mother. The surgery was planned and went on seamless and doctor was soft spoken and kind in explaining the process and procedures. The hospital staffs were also kind and well behaved." },
  { kind: "quote", name: "Sameer Vaishnav", role: "Whitefield", quote: "Dr. Janaki Bhayani is the best ophthalmologist in terms of attitude, knowledge and care point of view. Hope all doctors have such humane touch." },
  { kind: "quote", name: "Shashank Shashi", role: "Davangere", quote: "For best results and good eye LASIK services must visit center. The staff is also friendly even before and after LASIK. If anyone want to go for LASIK surgery and eye problems must visit Nethradhama Lasik center Davanagere." },
  { kind: "quote", name: "Swaroop Kishan", role: "Yelahanka", quote: "Dr. Sneha was incredibly kind, patient, and attentive. She listened carefully to all the concerns without rushing the appointment and made us feel completely at ease. Also very kind, professional and attentive staff." },
  { kind: "quote", name: "Ashok Kumar KR", role: "Rajajinagar", quote: "The experience was good right from welcoming, accepting Yashasvini health card, directing to the right doctor for check, diagnosing or checking, explaining, caring and prescribing. The problem was taken up with care, over all a good experience." },
  { kind: "quote", name: "Manoj Chouhan", role: "Whitefield", quote: "I visited Nethradhama hospital Whitefield. I did cataract surgery with Dr Anargh. Very nice experience in this hospital, very helpful, clearly explained, good service." },
  { kind: "quote", name: "Vinu Karthik", role: "Yelahanka", quote: "I am happy with the doctor visit, Dr Sadhwini M H ma'am. She listened to us patiently, understood the problem and guided us on best practices to improve eyesight. Thank you for the support." },
  { kind: "quote", name: "Bindu Shetty", role: "Rajajinagar", quote: "Good response from all counters and I had a great experience with Dr. Avena B Patel mam. I'm very happy with the care. Must suggested eye hospital 👍" },
  { kind: "quote", name: "Tenzin Younten", role: "Mysuru", quote: "I have consulted Doctor Priya, Richa and Naveen. It was a very good experience to have a conversation and advice." },
];

const columns: Card[][] = [
  [
    { kind: "video", name: "Dr. Mythili Bhat", caption: "Exceptional care and results within a day", image: "/images/home/story-mythili.jpg", videoUrl: "https://www.youtube.com/shorts/wg23rsWxrI0" },
    reviews[0],
  ],
  [
    reviews[1],
    { kind: "video", name: "Ujwal Chande", caption: "10/10 experience at Nethradhama", image: "/images/home/story-ujwal.jpg", videoUrl: "https://www.youtube.com/shorts/TfWgW2IPfYI" },
  ],
  [
    { kind: "video", name: "Ramya", caption: "Took great care at every step of the procedure", image: "/images/home/story-ramya.jpg", videoUrl: "https://www.youtube.com/shorts/d1nF8dZw7E8" },
    reviews[2],
  ],
  [
    reviews[3],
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
    <InfoButton
      className="flex h-full w-full min-h-0 min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#dbe1ea] bg-white p-[clamp(16px,1.8vw,26px)] text-left text-[#243675] transition-[border-color,box-shadow] duration-300 hover:border-[#b9c6d8] hover:shadow-[0_14px_34px_#0623440f]"
      title={card.name}
      content={<><p className="text-[13px]! font-medium uppercase tracking-[.06em]">{card.role} · Patient review</p><p className="text-[17px]! leading-[1.6] text-[#243675]!">&ldquo;{card.quote}&rdquo;</p></>}
    >
      <span className="flex w-full items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[.06em] text-orange"><StarIcon aria-hidden="true" className="size-4 rounded-full bg-orange p-[3px] text-white" /> Patient review</span>
        <span className="inline-flex items-center gap-1 text-[12px] text-[#233981]">Read <PlusIcon aria-hidden="true" className="size-3" /></span>
      </span>
      <blockquote className="m-0 mt-4 line-clamp-4 wrap-anywhere text-[clamp(18px,1.65vw,24px)] font-medium leading-[1.28] tracking-[-.02em]">&ldquo;{card.quote}&rdquo;</blockquote>
      <span className="mt-auto flex w-full items-center gap-3 pt-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy text-[13px] font-bold text-white" aria-hidden="true">{card.name.charAt(0)}</span>
        <span className="min-w-0">
          <b className="block truncate text-[14px] font-medium">{card.name}</b>
          <small className="block truncate text-[12px] text-[#505c73]">{card.role}</small>
        </span>
      </span>
    </InfoButton>
  );
}

export function Testimonials({ stories = [] }: { stories?: Card[] }) {
  const [page, setPage] = useState(0);
  const videos = stories.filter((card) => card.kind === "video");
  const quotes = [...stories.filter((card) => card.kind === "quote"), ...reviews];
  const pageCount = Math.max(1, Math.ceil(Math.max(videos.length, quotes.length) / 4));
  const visibleColumns = columns.map((column, index) =>
    column.map((fallback) => (fallback.kind === "video" ? videos[page * 4 + index] : quotes[(page * 4 + index) % quotes.length]) ?? fallback),
  );

  return (
    <section className="my-4 rounded-[40px] bg-linear-to-b from-[#f4f7fc] to-[#e7eef6] px-[5.1%] py-[clamp(32px,4.2vw,64px)] font-[system-ui,sans-serif] text-[#243675] scroll-mt-6 max-narrow:rounded-[28px]" id="stories">
      <div className="text-center">
        <span className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-[12px]">Patient Stories</span>
        <h2 className="mx-auto mt-4 max-w-[760px] text-[clamp(28px,3.65vw,54px)] font-medium! leading-[1.1] tracking-[-.035em]">What Patients Say About <br className="max-narrow:hidden" />Their Care &amp; Experience</h2>
        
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
