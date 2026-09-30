"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/shared/eyebrow";
import { BookingLink } from "@/components/shared/interaction-provider";

const locations: [string, string, string, string, string][] = [
  [
    "Centre of excellence",
    "Jayanagar",
    "256/14, Kanakapura Main Road, 7th Block, Jayanagar, Bangalore, Karnataka - 560070.",
    "Mon-Sat, 8:00 AM-9:00 PM",
    "/Hospital%20photo.png",
  ],
  [
    "Bengaluru",
    "Rajajinagar",
    "30, 19th Main Road, 2nd Block Rajajinagar, Bangalore, Karnataka - 560010.",
    "Mon-Sat, 9:00 AM-8:00 PM",
    "/Hospital%20photo%20%281%29.png",
  ],
  [
    "Bengaluru",
    "Indiranagar",
    "29, 80 Feet Road, HAL 3rd STAGE, Indiranagar, Bangalore, Karnataka, India, 560075",
    "Mon-Sat, 8:30 AM-8:00 PM",
    "/images/indiranagar.webp",
  ],
  [
    "Bengaluru",
    "Whitefield",
    "over A Ground Floor, 97, Survey No. 152, Road no 2, EPIP Industrial Area, Whitefield, Bengaluru",
    "Mon-Sat, 8:30 AM-8:00 PM",
    "/images/whitefield.webp",
  ],
  [
    "Chamarajapuram",
    "Mysuru",
    "No. 1118, Geetha Rd, Chamarajapuram, Mysuru, Karnataka - 570005.",
    "Mon-Sat, 8:30 AM-8:00 PM",
    "/Hospital%20photo.png",
  ],
];

export function Locations() {
  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "Bengaluru"
      ? locations.slice(0, 4)
      : filter === "Other cities"
        ? locations.slice(4)
        : locations;
  return (
    <section
      className="lg:py-18 py-8 px-[var(--page-gutter)] scroll-mt-6"
      id="locations"
    >
      <div className="flex justify-between items-center gap-7.5 max-tablet:flex-wrap">
        <div className="min-w-0">
          <Eyebrow className="max-tablet:mb-5">Our hospitals</Eyebrow>
          <h2 className="mb-2 text-[clamp(23px,3vw,38px)]">
            Find a Nethradhama
            <span className="text-orange"> Hospital Near You </span>
          </h2>
          <p className="text-[#555c62] text-base max-w-[760px]">
            Visit us in Jayanagar, Rajajinagar, Indiranagar, Whitefield,
            Yelahanka, Mysuru, Mangaluru or Davangere.
          </p>
        </div>
        <div
          className="flex items-center gap-3 shrink-0 max-narrow:gap-2 max-narrow:flex-wrap"
          role="group"
          aria-label="Filter hospitals"
        >
          {["All", "Bengaluru", "Other cities"].map((city) => (
            <button
              type="button"
              key={city}
              aria-pressed={filter === city}
              onClick={() => setFilter(city)}
              className="px-4.25 py-2.5 border border-[#d4dee8] rounded-[25px] bg-white text-sm font-bold text-navy cursor-pointer aria-pressed:bg-navy aria-pressed:text-white aria-pressed:border-navy [@media(hover:hover)]:hover:border-orange max-narrow:px-3.5"
            >
              {city}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">
        {filtered.length} hospitals shown for {filter}.
      </p>
      <div
        key={filter}
        className="mobile-card-scroll grid grid-cols-2 gap-6 mt-7.5 max-narrow:grid-cols-1"
        role="region"
        aria-label="Hospital cards — swipe to explore"
        tabIndex={0}
      >
        {filtered.map(([tag, title, address, hours, image]) => (
          <article
            className="grid grid-cols-[.85fr_1.15fr] border border-[#e1e6ed] rounded-[22px] bg-white overflow-hidden transition-transform duration-200 [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:shadow-[0_14px_28px_#00244314] motion-reduce:transition-none max-tablet:grid-cols-1"
            key={title}
          >
            <div
              role="img"
              aria-label={`Nethradhama ${title} hospital`}
              style={{ backgroundImage: `url(${image})` }}
              className="min-h-[215px] bg-cover bg-center max-tablet:min-h-[220px] max-narrow:min-h-60"
            />
            <div className="p-4.5 max-narrow:p-5.5">
              <b className="inline-block px-2.75 py-1.5 rounded-[20px] bg-navy text-white uppercase text-[10px] tracking-[0.025em]">
                {tag}
              </b>
              <h3 className="text-[21px] mt-3.5 mb-2.25">{title}</h3>
              <p className="text-[#8b98a9] text-[13px] leading-[1.45] min-h-10 mb-3 max-tablet:min-h-0">
                {address}
              </p>
              <small className="block text-[13px]">◷ &nbsp; {hours}</small>
              <footer className="flex flex-wrap gap-2 mt-2">
                <a
                  className="px-2.75 py-2 border border-navy rounded-3xl text-xs font-bold whitespace-nowrap [@media(hover:hover)]:hover:text-white [@media(hover:hover)]:hover:bg-navy max-narrow:px-3.5"
                  href="tel:+918026088000"
                >
                  ☎ &nbsp; Call
                </a>
                <a
                  className="px-2.75 py-2 border border-navy rounded-3xl text-xs font-bold whitespace-nowrap [@media(hover:hover)]:hover:text-white [@media(hover:hover)]:hover:bg-navy max-narrow:px-3.5"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Nethradhama ${title} ${address}`)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  ⌖ &nbsp; Directions
                </a>
                <BookingLink
                  className="px-2.75 py-2 border border-orange rounded-3xl text-xs font-bold whitespace-nowrap bg-orange text-white max-narrow:px-3.5"
                  location={title}
                >
                  ▣ &nbsp; Book
                </BookingLink>
              </footer>
            </div>
          </article>
        ))}
        {filter === "All" && (
          <article className="grid grid-cols-[.85fr_1.15fr] border border-[#e1e6ed] rounded-[22px] bg-white overflow-hidden max-tablet:grid-cols-1">
            <div
              role="img"
              aria-label="Nethradhama hospital entrance"
              className="min-h-[215px] bg-[url('/images/rajajinagar.webp')] bg-cover bg-center max-tablet:min-h-[220px]"
            />
            <div className="flex flex-col items-start justify-center p-6">
              <b className="inline-block px-2.75 py-1.5 rounded-[20px] bg-navy text-white uppercase text-[10px]">
                Karnataka
              </b>
              <h3 className="my-5 text-[21px]">More locations</h3>
              <button
                type="button"
                className="rounded-full bg-orange px-4 py-3 text-xs font-bold text-white"
                onClick={() => setFilter("Other cities")}
              >
                ⌖ &nbsp; View All Location
              </button>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
