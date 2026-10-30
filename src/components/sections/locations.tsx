"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Eyebrow } from "@/components/shared/eyebrow";
import { BookingLink } from "@/components/shared/interaction-provider";

type Location = { tag: string; title: string; address: string; hours: string; phone: string; image: string; region: "Bengaluru" | "Other cities" };

const locations: Location[] = [
  { tag: "Centre of excellence", title: "Jayanagar", address: "#256/14, Kanakapura Main Road, 7th Block, Jayanagar, Bangalore, Karnataka - 560070.", hours: "Mon-Sat: 8 AM-9 PM · Sun: 8 AM-1 PM", phone: "+919448071816", image: "/Hospital%20photo.png", region: "Bengaluru" },
  { tag: "Bengaluru", title: "Rajajinagar", address: "#30, 19th Main Road, 2nd Block, Rajajinagar, Bangalore, Karnataka - 560010.", hours: "Mon-Sat: 9 AM-8 PM · Sun: 9 AM-1 PM", phone: "+919972853918", image: "/Hospital%20photo%20%281%29.png", region: "Bengaluru" },
  { tag: "Bengaluru", title: "Indiranagar", address: "#29, 80 Feet Road, HAL 3rd Stage, Indiranagar, Bangalore, Karnataka - 560075.", hours: "Mon-Sat: 8:30 AM-8 PM · Sun: 9 AM-1 PM", phone: "+918197351609", image: "/images/indiranagar.webp", region: "Bengaluru" },
  { tag: "Bengaluru", title: "Whitefield", address: "Prasad Technology Park, Tower A Ground Floor, 97, Survey No. 152, Road No. 2, EPIP Industrial Area, Whitefield, Bengaluru - 560066.", hours: "Mon-Sat: 8:30 AM-8 PM · Sun: 9 AM-1 PM", phone: "+919900008083", image: "/images/whitefield.webp", region: "Bengaluru" },
  { tag: "Bengaluru", title: "Yelahanka", address: "94, 1st A Main Road, Sector A, Yelahanka Satellite Town, Bengaluru, Karnataka - 560064.", hours: "Mon-Sat: 8:30 AM-8 PM · Sun: 9 AM-1 PM", phone: "+919900777567", image: "/images/jayanagar.webp", region: "Bengaluru" },
  { tag: "Chamarajapuram", title: "Mysuru", address: "No. 1118, Geetha Road, Chamarajapuram, Mysuru, Karnataka - 570005.", hours: "Mon-Sat: 8:30 AM-8 PM · Sun: 9 AM-1 PM", phone: "+919902412131", image: "/Hospital%20photo.png", region: "Other cities" },
  { tag: "Coastal Karnataka", title: "Mangaluru", address: "Jugul Towers, Sim Center, 2nd Floor, Mallikatte, Kadri, Mangaluru, Karnataka - 575002.", hours: "Mon-Sat: 8:30 AM-8 PM · Sun: 9 AM-1 PM", phone: "+919741026389", image: "/images/whitefield.webp", region: "Other cities" },
  { tag: "Central Karnataka", title: "Davangere", address: "#2791, L.S. Arcade, 3rd Main, 3rd Cross, Mamas Joint Road, MCC 'B' Block, Davangere, Karnataka - 577004.", hours: "Mon-Sat: 8:30 AM-8 PM · Sun: 9 AM-1 PM", phone: "+919482001795", image: "/images/rajajinagar.webp", region: "Other cities" },
];

const CARDS_PER_PAGE = 4;

function HospitalCard({ location }: { location: Location }) {
  const { tag, title, address, hours, phone, image } = location;
  return <article className="group grid min-h-[245px] grid-cols-[.9fr_1.1fr] overflow-hidden rounded-[22px] border border-[#e1e6ed] bg-white transition-[transform,box-shadow,border-color,background-color,color] duration-500 [@media(hover:hover)]:hover:-translate-y-1.5 [@media(hover:hover)]:hover:border-navy [@media(hover:hover)]:hover:bg-navy [@media(hover:hover)]:hover:text-white [@media(hover:hover)]:hover:shadow-[0_18px_34px_#06234455] motion-reduce:transition-none max-tablet:grid-cols-1">
    <div role="img" aria-label={`Nethradhama ${title} hospital`} style={{ backgroundImage: `url(${image})` }} className="min-h-[245px] bg-cover bg-center transition-transform duration-700 [@media(hover:hover)]:group-hover:scale-[1.04] motion-reduce:transition-none max-tablet:min-h-[210px]" />
    <div className="p-5.5 max-narrow:p-5">
      <b className="inline-block rounded-[20px] bg-navy px-2.75 py-1.5 text-[10px] uppercase tracking-[.025em] text-white">{tag}</b>
      <h3 className="mt-3.5 mb-2 text-[21px]">{title}</h3>
      <p className="mb-3 min-h-10 text-[13px] leading-[1.45] text-[#8b98a9] transition-colors duration-300 [@media(hover:hover)]:group-hover:text-[#c8d8e6] max-tablet:min-h-0">{address}</p>
      <small className="block text-[13px]">◷ &nbsp; {hours}</small>
      <footer className="mt-2 flex flex-nowrap items-center gap-1.5">
        <a className="rounded-3xl border border-navy px-2 py-1.75 text-[10px] font-bold whitespace-nowrap [@media(hover:hover)]:group-hover:border-white [@media(hover:hover)]:group-hover:text-white" href={`tel:${phone}`}>☎ &nbsp; Call</a>
        <a className="rounded-3xl border border-navy px-2 py-1.75 text-[10px] font-bold whitespace-nowrap [@media(hover:hover)]:group-hover:border-white [@media(hover:hover)]:group-hover:text-white" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Nethradhama ${title} ${address}`)}`} target="_blank" rel="noreferrer">⌖ &nbsp; Directions</a>
        <BookingLink className="rounded-3xl border border-orange bg-orange px-2 py-1.75 text-[10px] font-bold whitespace-nowrap text-white" location={title}>▣ &nbsp; Book</BookingLink>
      </footer>
    </div>
  </article>;
}

export function Locations() {
  const [filter, setFilter] = useState("All");
  const [activePage, setActivePage] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const cardDeckRef = useRef<HTMLDivElement>(null);
  const filtered = filter === "All" ? locations : locations.filter((location) => location.region === filter);
  const pages = useMemo(() => Array.from({ length: Math.ceil(filtered.length / CARDS_PER_PAGE) }, (_, index) => filtered.slice(index * CARDS_PER_PAGE, (index + 1) * CARDS_PER_PAGE)), [filtered]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || pages.length < 2) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (window.innerWidth < 992) return;
      const range = Math.max(section.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(-section.getBoundingClientRect().top / range, 0), 1);
      setActivePage(Math.min(pages.length - 1, Math.round(progress * (pages.length - 1))));
    };
    const requestUpdate = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => { if (frame) window.cancelAnimationFrame(frame); window.removeEventListener("scroll", requestUpdate); window.removeEventListener("resize", requestUpdate); };
  }, [pages.length]);

  useEffect(() => {
    const deck = cardDeckRef.current;
    if (!deck || filtered.length < 2) return;
    deck.scrollTo({ left: 0 });

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const timer = window.setInterval(() => {
      if (window.innerWidth >= 620 || deck.matches(":hover")) return;
      const cardWidth = deck.clientWidth + 14;
      const current = Math.round(deck.scrollLeft / cardWidth);
      const next = (current + 1) % filtered.length;
      deck.scrollTo({ left: next * cardWidth, behavior: "smooth" });
    }, 3500);

    return () => window.clearInterval(timer);
  }, [filter, filtered.length]);

  return <section ref={sectionRef} className={`hospital-scroll-stage scroll-mt-6 ${pages.length > 1 ? "hospital-scroll-stage-active" : ""}`} id="locations">
    <div className="hospital-sticky-panel px-[var(--page-gutter)] py-3 lg:py-4">
      <div className="flex items-center justify-between gap-7.5 max-tablet:flex-wrap">
        <div className="min-w-0">
          <Eyebrow className="mb-2">Our hospitals</Eyebrow>
          <h2 className="mb-1 text-[clamp(23px,3vw,38px)]">Find a Nethradhama <span className="text-orange">Hospital Near You</span></h2>
          <p className="max-w-[760px] text-base text-[#555c62]">Visit us in Jayanagar, Rajajinagar, Indiranagar, Whitefield, Yelahanka, Mysuru, Mangaluru or Davangere.</p>
        </div>
        <div className="flex shrink-0 items-center gap-3 max-narrow:flex-wrap" role="group" aria-label="Filter hospitals">
          {["All", "Bengaluru", "Other cities"].map((city) => <button type="button" key={city} aria-pressed={filter === city} onClick={() => { setFilter(city); setActivePage(0); }} className="rounded-[25px] border border-[#d4dee8] bg-white px-4.25 py-2.5 text-sm font-bold text-navy aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white">{city}</button>)}
        </div>
      </div>
      <p className="sr-only" role="status">{filtered.length} hospitals shown. Page {activePage + 1} of {pages.length}.</p>
      <div ref={cardDeckRef} className="hospital-card-deck mt-4" role="region" aria-label="Hospital cards — swipe to explore" tabIndex={0}>
        {pages.map((page, index) => <div key={`${filter}-${index}`} className="hospital-card-page grid grid-cols-2 gap-4 max-narrow:grid-cols-1" data-active={activePage === index} data-position={index < activePage ? "before" : "after"}>
          {page.map((location) => <HospitalCard key={location.title} location={location} />)}
        </div>)}
      </div>
    </div>
  </section>;
}
