"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon, ClockIcon, MapPinIcon, PhoneIcon } from "@heroicons/react/24/outline";
import { BookingLink } from "@/components/shared/interaction-provider";

type Centre = { title: string; tag: string; address: string; hours: string; phone: string; image: string; position?: string };

const centres: Centre[] = [
  { title: "Jayanagar", tag: "Centre of Excellence · Bengaluru", address: "#256/14 Kanakapura Main Rd, 7th Block, Jayanagar, Bengaluru 560070", hours: "Mon–Sat 8 AM – 9 PM\nSun 8 AM – 1 PM", phone: "+91 94480 71816\n080 2608 8000", image: "/images/home/jayanagar-hospital.jpg", position: "center 58%" },
  { title: "Rajajinagar", tag: "Bengaluru", address: "#30, 19th Main Road, 2nd Block, Rajajinagar, Bengaluru 560010", hours: "Mon–Sat 9 AM – 8 PM\nSun 9 AM – 1 PM", phone: "+91 99728 53918", image: "/images/rajajinagar.webp" },
  { title: "Indiranagar", tag: "Bengaluru", address: "#29, 80 Feet Road, HAL 3rd Stage, Indiranagar, Bengaluru 560075", hours: "Mon–Sat 8:30 AM – 8 PM\nSun 9 AM – 1 PM", phone: "+91 81973 51609", image: "/images/indiranagar.webp" },
  { title: "Whitefield", tag: "Bengaluru", address: "Prasad Technology Park, Tower A, EPIP Industrial Area, Whitefield, Bengaluru 560066", hours: "Mon–Sat 8:30 AM – 8 PM\nSun 9 AM – 1 PM", phone: "+91 99000 08083", image: "/images/whitefield.webp" },
  { title: "Yelahanka", tag: "Bengaluru", address: "94, 1st A Main Road, Sector A, Yelahanka Satellite Town, Bengaluru 560064", hours: "Mon–Sat 8:30 AM – 8 PM\nSun 9 AM – 1 PM", phone: "+91 99007 77567", image: "/images/jayanagar.webp" },
  { title: "Mysuru", tag: "Chamarajapuram", address: "No. 1118, Geetha Road, Chamarajapuram, Mysuru 570005", hours: "Mon–Sat 8:30 AM – 8 PM\nSun 9 AM – 1 PM", phone: "+91 99024 12131", image: "/images/home/mysuru-hospital.jpg", position: "center 52%" },
  { title: "Mangaluru", tag: "Coastal Karnataka", address: "Jugul Towers, Sim Center, 2nd Floor, Mallikatte, Kadri, Mangaluru 575002", hours: "Mon–Sat 8:30 AM – 8 PM\nSun 9 AM – 1 PM", phone: "+91 97410 26389", image: "/images/whitefield.webp" },
  { title: "Davangere", tag: "Central Karnataka", address: "#2791, L.S. Arcade, 3rd Main, 3rd Cross, MCC 'B' Block, Davangere 577004", hours: "Mon–Sat 8:30 AM – 8 PM\nSun 9 AM – 1 PM", phone: "+91 94820 01795", image: "/images/rajajinagar.webp" },
];

export function Locations() {
  const [active, setActive] = useState(0);
  const centre = centres[active];
  return (
    <section className="my-4 rounded-[40px] bg-white px-[clamp(20px,5vw,72px)] py-[clamp(28px,3.35vw,48px)] [font-family:system-ui,sans-serif] text-[#243675] max-narrow:rounded-[28px] scroll-mt-6" id="centres">
      <div className="flex flex-wrap items-end justify-between gap-5 max-narrow:flex-col max-narrow:items-center max-narrow:gap-3 max-narrow:text-center">
        <h2 className="text-[clamp(30px,3.9vw,56px)] font-medium! leading-[1.08] tracking-[-.04em]">Find Nethradhama<br />Near You.</h2>
        <p className="max-w-[420px] text-[15px] leading-[1.5] text-[#6b7a89]">Visit us in Jayanagar, Rajajinagar, Indiranagar, Whitefield, Yelahanka, Mysuru, Mangaluru or Davangere.</p>
      </div>

      <div className="mt-9 grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] items-start gap-4 max-tablet:mt-8 max-tablet:grid-cols-[minmax(0,1fr)]">
        <div className="hidden items-center justify-between gap-2 rounded-[20px] bg-[#ffe2cc] p-3 max-narrow:flex" role="group" aria-label="Select a centre">
          <button type="button" aria-label="Previous centre" className="grid size-10 shrink-0 place-items-center rounded-full bg-white" onClick={() => setActive((index) => (index + centres.length - 1) % centres.length)}><ChevronLeftIcon className="size-5" /></button>
          <div aria-live="polite" className="min-w-0 text-center">
            <span className="block text-lg font-medium">{centre.title}</span>
            <small className="block text-xs text-[#505c73]">{centre.tag}</small>
          </div>
          <button type="button" aria-label="Next centre" className="grid size-10 shrink-0 place-items-center rounded-full bg-white" onClick={() => setActive((index) => (index + 1) % centres.length)}><ChevronRightIcon className="size-5" /></button>
        </div>
        <div className="grid min-w-0 gap-2 max-narrow:hidden" role="tablist" aria-label="Centres">
          {centres.map((item, index) => (
            <button
              type="button"
              key={item.title}
              role="tab"
              aria-selected={active === index}
              onClick={() => setActive(index)}
              className={`flex items-center justify-between gap-3 min-h-20 rounded-[20px] px-[22px] pr-4 text-left transition-colors max-narrow:min-h-16 max-narrow:shrink-0 max-narrow:snap-start max-narrow:gap-4 max-narrow:px-3 ${active === index ? "bg-[#ffe2cc] min-h-[84px]" : "bg-[#ebeff4] hover:bg-[#e3eaf1]"}`}
            >
              <span>
                <b className={`block text-[20px] font-medium ${active === index ? "text-orange" : "text-navy"}`}>{item.title}</b>
                <small className="block text-[14px] text-[#505c73]">{item.tag}</small>
              </span>
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${active === index ? "bg-orange text-white" : "bg-white text-navy"}`}><ArrowUpRightIcon aria-hidden="true" className="size-4 stroke-2" /></span>
            </button>
          ))}
        </div>

        <div>
          <article className="relative h-[300px] w-full overflow-hidden rounded-[28px] max-narrow:hidden">
            <Image src={centre.image} alt={`Nethradhama ${centre.title}`} fill className="object-cover" style={{ objectPosition: centre.position }} sizes="(max-width: 900px) 100vw, 60vw" key={centre.image} />
          </article>
          <div className="mt-4 grid min-h-[198px] grid-cols-3 gap-6 rounded-[28px] bg-[#ebeff4] p-6 max-narrow:mt-0 max-narrow:min-h-0 max-narrow:grid-cols-1 max-narrow:gap-4 max-narrow:p-4">
            <div>
              <p className="m-0 flex flex-col items-start gap-1.5 text-[16px] font-medium uppercase tracking-[.11em] text-[#8795a6]"><MapPinIcon aria-hidden="true" className="size-4 text-[#126dbf]" /> Address</p>
              <p className="mt-2 whitespace-pre-line wrap-anywhere text-[16px] leading-[1.5]">{centre.address}</p>
            </div>
            <div>
              <p className="m-0 flex flex-col items-start gap-1.5 text-[16px] font-medium uppercase tracking-[.11em] text-[#8795a6]"><ClockIcon aria-hidden="true" className="size-4 text-[#126dbf]" /> Hours</p>
              <p className="mt-2 whitespace-pre-line wrap-anywhere text-[16px] leading-[1.5]">{centre.hours}</p>
            </div>
            <div>
              <p className="m-0 flex flex-col items-start gap-1.5 text-[16px] font-medium uppercase tracking-[.11em] text-[#8795a6]"><PhoneIcon aria-hidden="true" className="size-4 text-[#126dbf]" /> Phone</p>
              <p className="mt-2 whitespace-pre-line wrap-anywhere text-[16px] leading-[1.5]">
                {centre.phone.split("\n").map((phone) => <a className="block" key={phone} href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>)}
              </p>
            </div>
          </div>
          <article className="relative mt-4 h-[240px] w-full overflow-hidden rounded-[28px] max-narrow:hidden">
            <Image src="/images/home/centres-map.jpg" alt="Map of Nethradhama centres across Bengaluru" fill className="object-fill" sizes="(max-width: 900px) 100vw, 50vw" />
            <div className="absolute bottom-4 left-4">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Nethradhama ${centre.title} ${centre.address}`)}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-white px-4 py-2.5 text-[14px] font-normal text-[#243675] shadow-[0_6px_16px_#06234425]"
              >
                Open in Google Maps ↗
              </a>
            </div>
          </article>
          <BookingLink location={centre.title} className={`mt-3 inline-flex rounded-full bg-orange px-4 py-2 text-sm text-white max-narrow:flex max-narrow:justify-center ${active === 0 ? "narrow:hidden" : ""}`}>Book at {centre.title}</BookingLink>
        </div>
      </div>
    </section>
  );
}
