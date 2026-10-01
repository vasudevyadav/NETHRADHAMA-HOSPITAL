"use client";

import { Eyebrow } from "@/components/shared/eyebrow";
import { useEffect, useRef, useState } from "react";
import { InfoButton, BookingLink, DetailDirectory, DetailArticle, useInteractions } from "@/components/shared/interaction-provider";
import { arrowButtonClass } from "@/components/shared/arrow-button";

const doctors = [
  { name: "Prof. Dr. Sri Ganesh", role: "Chairman & MD · Phaco & Refractive Surgery · Inventor of GG Cystitome Maker", image: "/portrait.png", concern: "Cataract" },
  { name: "Dr. Suman Shree Ramaswamy", role: "CEO & Director · Anaesthesiology", image: "/portrait%20(1).png", concern: "I am not sure" },
  { name: "Dr. Supriya Sriganesh", role: "Executive Director · Phaco & Refractive Surgery", image: "/portrait%20(2).png", concern: "LASIK & Refractive Surgery" },
];

function DoctorDetails({ doctor }: { doctor: typeof doctors[number] }) {
  return <>
    <p>{doctor.role}</p>
    <p>Choose your preferred branch and consultation type to enquire about an appointment with {doctor.name}.</p>
    <BookingLink className={arrowButtonClass(false)} doctor={doctor.name} treatment={doctor.concern}>Enquire about an appointment →</BookingLink>
  </>;
}

function DoctorCards() {
  const { open } = useInteractions();
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const move = (direction: number) => {
    if (matchMedia("(width < 620px)").matches && track.current) {
      const element = track.current;
      const card = element.firstElementChild as HTMLElement | null;
      const step = (card?.offsetWidth ?? element.clientWidth) + parseFloat(getComputedStyle(element).columnGap);
      element.scrollBy({ left: direction * step, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      return;
    }
    setActive((current) => (current + direction + doctors.length) % doctors.length);
  };
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      const element = track.current;
      if (matchMedia("(width < 620px)").matches && element) {
        const card = element.firstElementChild as HTMLElement | null;
        const step = (card?.offsetWidth ?? element.clientWidth) + parseFloat(getComputedStyle(element).columnGap);
        const atEnd = element.scrollLeft + element.clientWidth >= element.scrollWidth - 2;
        element.scrollTo({ left: atEnd ? 0 : element.scrollLeft + step, behavior: "smooth" });
        return;
      }
      setActive((current) => (current + 1) % doctors.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div role="region" aria-roledescription="carousel" aria-label="Nethradhama specialists" className="mt-7" onKeyDown={(event) => { if (event.altKey || event.ctrlKey || event.metaKey) return; if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); } if (event.key === "ArrowRight") { event.preventDefault(); move(1); } }}>
      <div ref={track} className="mobile-card-scroll grid grid-cols-3 gap-16.25 pr-6.25 max-wide:gap-8.75 max-tablet:gap-5 max-tablet:pr-0 max-narrow:grid-cols-1 max-narrow:gap-7 min-[621px]:max-tablet:gap-4">
      {doctors.map((_, offset) => {
        const doctor = doctors[(active + offset) % doctors.length];
        return (
        <article
          key={doctor.name}
          className="group relative h-99 rounded-2xl bg-cover bg-top transition-transform duration-200 [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:shadow-[0_18px_28px_#00244320] motion-reduce:transition-none max-tablet:h-80 max-narrow:h-auto max-narrow:aspect-[318/396]"
          style={{ backgroundImage: `url('${doctor.image}')` }}
        >
          <div className="absolute bottom-7 left-[14%] w-[98%] rounded-xl border border-transparent bg-white p-3 text-[#202020] shadow-[0_14px_24px_#18314410] transition-colors duration-200 group-focus-within:border-white group-focus-within:bg-navy group-focus-within:text-white [@media(hover:hover)]:group-hover:border-white [@media(hover:hover)]:group-hover:bg-navy [@media(hover:hover)]:group-hover:text-white max-tablet:left-[5%] max-tablet:bottom-3 max-tablet:w-[90%] max-tablet:p-2.5 max-narrow:left-[8%] max-narrow:bottom-5 max-narrow:w-[88%] max-narrow:p-4">
            <b className="block text-[17px] font-bold tracking-[-0.03em] max-tablet:text-sm">{doctor.name.toUpperCase()}</b>
            <span className="mt-2 block text-[15px] leading-[1.2] text-[#7b8393] group-focus-within:text-white [@media(hover:hover)]:group-hover:text-white max-tablet:text-xs">{doctor.role}</span>
            <button type="button" className="mt-2.25 inline-block rounded-3xl border border-white bg-orange px-3 py-1.5 text-sm font-bold text-white opacity-0 [@media(hover:none)]:opacity-100 transition-opacity group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:opacity-100" onClick={() => open({ title: doctor.name, content: <DoctorDetails doctor={doctor} /> })}>View Profile →<span className="sr-only"> {doctor.name}</span></button>
          </div>
        </article>
      )})}
      </div>
      <div className="mt-12 flex items-center gap-4 max-narrow:hidden">
        <div className="h-1 flex-1 overflow-hidden rounded bg-[#c7c7c7]"><span className="block h-full bg-navy transition-[width] duration-300" style={{ width: `${((active + 1) / doctors.length) * 100}%` }} /></div>
        <button type="button" aria-label="Previous specialist" onClick={() => move(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-navy bg-transparent text-xl">←</button>
        <button type="button" aria-label="Next specialist" onClick={() => move(1)} className="grid h-11 w-11 place-items-center rounded-full border border-navy bg-transparent text-xl">→</button>
      </div>
    </div>
  );
}

function TeamButton() {
  return <InfoButton className={arrowButtonClass(false)} title="Meet the specialists" content={<DetailDirectory>{doctors.map((doctor) => <DetailArticle title={doctor.name} key={doctor.name}><DoctorDetails doctor={doctor} /></DetailArticle>)}</DetailDirectory>}>View All Team</InfoButton>;
}

export function Doctors() {
  return (
    <section className="bg-cream pt-10 pb-10 px-[var(--page-gutter)] scroll-mt-6" id="doctors">
      <div className="flex justify-between items-center gap-7.5 max-tablet:flex-wrap">
        <div className="min-w-0">
          <Eyebrow className="max-tablet:mb-5">Meet the ophthalmologists</Eyebrow>
        
            <h2 className="mb-2 text-[clamp(23px,3vw,38px)]">
           Know Your Doctor
            <span className="text-orange"> Before You Visit </span>
          </h2>
          {/* <p className="text-[#555c62] text-base max-w-[720px]">Meet Nethradhama&apos;s leadership and specialist ophthalmologists before choosing your doctor and branch.</p> */}
        </div>
        <TeamButton />
      </div>
      <DoctorCards />
    </section>
  );
}
