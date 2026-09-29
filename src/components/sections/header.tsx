"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { arrowButtonClass } from "@/components/shared/arrow-button";

const navLinks: [string, string][] = [["Treatments", "treatments"], ["Doctors", "doctors"], ["Locations", "locations"], ["Patient information", "faq"], ["About", "about"]];

function MobileMenu() {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details ref={ref} className="hidden max-tablet:block relative" onKeyDown={(event) => { if (event.key === "Escape") { event.currentTarget.open = false; event.currentTarget.querySelector("summary")?.focus(); } }}>
      <summary aria-label="Open navigation menu" className="text-2xl list-none p-2">☰</summary>
      <div className="absolute right-0 top-full w-[230px] p-3.5 rounded-xl bg-white shadow-[0_12px_30px_#00244320]">
        {[...navLinks, ["Book appointment", "appointment"]].map(([label, id]) => (
          <a key={id} className="block p-3" href={`#${id}`} onClick={() => { if (ref.current) ref.current.open = false; }}>{label}</a>
        ))}
      </div>
    </details>
  );
}

function MainNavigation() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-10% 0px -60% 0px", threshold: 0 });
    ["treatments", "doctors", "locations", "faq", "about"].forEach((id) => { const node = document.getElementById(id); if (node) observer.observe(node); });
    return () => observer.disconnect();
  }, []);
  return (
    <nav aria-label="Main navigation" className="flex items-center gap-7 ml-auto max-tablet:hidden">
      {navLinks.map(([label, id]) => (
        <a
          key={id}
          className={`text-sm font-bold pt-4.5 pb-3.5 px-0 border-b-2 ${active === id ? "border-orange" : "border-transparent"} text-[#252d3c] hover:border-orange max-wide:text-xs max-wide:gap-4`}
          href={`#${id}`}
          aria-current={active === id ? "location" : undefined}
          onClick={() => setActive(id)}
        >{label}</a>
      ))}
    </nav>
  );
}

export function Header() {
  return (
    <>
      <div className="flex items-center justify-between gap-5 min-h-9 px-[var(--page-gutter)] bg-navy-deep text-[#bfcbd7] text-[11px] max-narrow:flex-wrap max-narrow:justify-center max-narrow:gap-1.5 max-narrow:py-1.5 max-narrow:text-[9px]">
        <span>Vision care par excellence · Serving patients since 1994</span>
        <span className="ml-auto max-narrow:ml-0 max-narrow:hidden">Enquiry: 080 2608 8000</span>
        <a className="self-stretch flex items-center px-4.5 bg-orange text-white font-bold max-narrow:px-2.5 max-narrow:py-[5px] max-narrow:rounded" href="tel:+919845195898">☎ &nbsp; Eye emergency: +91 98451 95898</a>
      </div>
      <header className="flex items-center justify-between gap-6 min-h-[72px] py-2.5 px-[var(--page-gutter)] bg-white relative z-5 max-narrow:min-h-[66px]">
        <a className="inline-flex shrink-0" href="#top">
          <Image src="/images/logo.webp" alt="Nethradhama Super Speciality Eye Hospital" width={302} height={44} priority className="w-[214px] h-auto max-wide:w-[185px]" />
        </a>
        <MainNavigation />
        <a className={`${arrowButtonClass(false)} whitespace-nowrap ml-5.5 max-wide:text-xs max-wide:px-4 max-wide:ml-0 max-tablet:hidden`} href="#appointment">▣ &nbsp; Book an appointment</a>
        <MobileMenu />
      </header>
    </>
  );
}
