"use client";

import Image from "next/image";
import { useState } from "react";
import { BookingLink } from "@/components/shared/interaction-provider";

type Centre = { title: string; tag: string; address: string; hours: string; phone: string; image: string };

const centres: Centre[] = [
  { title: "Jayanagar", tag: "Centre of Excellence · Bengaluru", address: "#256/14 Kanakapura Main Rd, 7th Block, Jayanagar, Bengaluru 560070", hours: "Mon–Sat 8 AM – 9 PM\nSun 8 AM – 1 PM", phone: "+91 94480 71816\n080 2608 8000", image: "/images/home/centres-walking.jpg" },
  { title: "Rajajinagar", tag: "Bengaluru", address: "#30, 19th Main Road, 2nd Block, Rajajinagar, Bengaluru 560010", hours: "Mon–Sat 9 AM – 8 PM\nSun 9 AM – 1 PM", phone: "+91 99728 53918", image: "/images/rajajinagar.webp" },
  { title: "Indiranagar", tag: "Bengaluru", address: "#29, 80 Feet Road, HAL 3rd Stage, Indiranagar, Bengaluru 560075", hours: "Mon–Sat 8:30 AM – 8 PM\nSun 9 AM – 1 PM", phone: "+91 81973 51609", image: "/images/indiranagar.webp" },
  { title: "Whitefield", tag: "Bengaluru", address: "Prasad Technology Park, Tower A, EPIP Industrial Area, Whitefield, Bengaluru 560066", hours: "Mon–Sat 8:30 AM – 8 PM\nSun 9 AM – 1 PM", phone: "+91 99000 08083", image: "/images/whitefield.webp" },
  { title: "Yelahanka", tag: "Bengaluru", address: "94, 1st A Main Road, Sector A, Yelahanka Satellite Town, Bengaluru 560064", hours: "Mon–Sat 8:30 AM – 8 PM\nSun 9 AM – 1 PM", phone: "+91 99007 77567", image: "/images/jayanagar.webp" },
  { title: "Mysuru", tag: "Chamarajapuram", address: "No. 1118, Geetha Road, Chamarajapuram, Mysuru 570005", hours: "Mon–Sat 8:30 AM – 8 PM\nSun 9 AM – 1 PM", phone: "+91 99024 12131", image: "/images/home/centres-walking.jpg" },
  { title: "Mangaluru", tag: "Coastal Karnataka", address: "Jugul Towers, Sim Center, 2nd Floor, Mallikatte, Kadri, Mangaluru 575002", hours: "Mon–Sat 8:30 AM – 8 PM\nSun 9 AM – 1 PM", phone: "+91 97410 26389", image: "/images/whitefield.webp" },
  { title: "Davangere", tag: "Central Karnataka", address: "#2791, L.S. Arcade, 3rd Main, 3rd Cross, MCC 'B' Block, Davangere 577004", hours: "Mon–Sat 8:30 AM – 8 PM\nSun 9 AM – 1 PM", phone: "+91 94820 01795", image: "/images/rajajinagar.webp" },
];

export function Locations() {
  const [active, setActive] = useState(0);
  const centre = centres[active];
  return (
    <section className="bg-white py-16 px-[var(--page-gutter)] scroll-mt-6" id="centres">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <h2 className="text-[clamp(26px,3vw,40px)] leading-[1.15] text-navy">8 centres.<br />One standard of care.</h2>
        <p className="text-[14px] text-[#6b7a89]">Bengaluru · Mysuru · Mangaluru · Davangere</p>
      </div>

      <div className="mt-8 grid grid-cols-[1fr_1.7fr] gap-6 max-tablet:grid-cols-1">
        <div className="grid gap-2.5" role="tablist" aria-label="Centres">
          {centres.map((item, index) => (
            <button
              type="button"
              key={item.title}
              role="tab"
              aria-selected={active === index}
              onClick={() => setActive(index)}
              className={`flex items-center justify-between gap-3 rounded-2xl px-5 py-4 text-left transition-colors ${active === index ? "bg-[#fde3cf]" : "bg-ice hover:bg-[#e7edf3]"}`}
            >
              <span>
                <b className={`block text-[17px] ${active === index ? "text-orange" : "text-navy"}`}>{item.title}</b>
                <small className="block text-[13px] text-[#6b7a89]">{item.tag}</small>
              </span>
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${active === index ? "bg-orange text-white" : "bg-white text-navy"}`}>↗</span>
            </button>
          ))}
        </div>

        <div>
          <article className="relative h-[280px] w-full overflow-hidden rounded-[20px]">
            <Image src={centre.image} alt={`Nethradhama ${centre.title}`} fill className="object-cover" sizes="(max-width: 900px) 100vw, 60vw" key={centre.image} />
          </article>
          <div className="mt-4 grid grid-cols-3 gap-5 rounded-2xl bg-ice p-6 max-narrow:grid-cols-1">
            <div>
              <p className="m-0 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[.08em] text-[#8795a6]"><span aria-hidden="true">📍</span> Address</p>
              <p className="mt-2 whitespace-pre-line text-[14px] leading-[1.5] text-navy">{centre.address}</p>
            </div>
            <div>
              <p className="m-0 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[.08em] text-[#8795a6]"><span aria-hidden="true">◷</span> Hours</p>
              <p className="mt-2 whitespace-pre-line text-[14px] leading-[1.5] text-navy">{centre.hours}</p>
            </div>
            <div>
              <p className="m-0 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[.08em] text-[#8795a6]"><span aria-hidden="true">☎</span> Phone</p>
              <p className="mt-2 whitespace-pre-line text-[14px] leading-[1.5] text-navy">
                <a href={`tel:${centre.phone.split("\n")[0].replace(/\s/g, "")}`}>{centre.phone}</a>
              </p>
            </div>
          </div>
          <article className="relative mt-4 h-[220px] w-full overflow-hidden rounded-[20px]">
            <Image src="/images/home/centres-map.jpg" alt="Map of Nethradhama centres across Bengaluru" fill className="object-cover" sizes="(max-width: 900px) 100vw, 60vw" />
            <div className="absolute bottom-4 left-4">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Nethradhama ${centre.title} ${centre.address}`)}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-white px-4 py-2.5 text-[13px] font-bold text-navy shadow-[0_6px_16px_#06234425]"
              >
                Open in Google Maps ↗
              </a>
            </div>
            <div className="absolute bottom-4 right-4">
              <BookingLink location={centre.title} className="rounded-full bg-orange px-4 py-2.5 text-[13px] font-bold text-white shadow-[0_6px_16px_#ff690040]">
                Book at {centre.title}
              </BookingLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
