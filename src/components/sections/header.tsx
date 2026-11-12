"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { arrowButtonClass } from "@/components/shared/arrow-button";

type MenuItem = { label: string; href: string };

const menuGroups: { label: string; href: string; items: MenuItem[] }[] = [
  { label: "Treatments", href: "/treatments", items: [
    { label: "All Treatments", href: "/treatments" },
    { label: "Cataract Surgery", href: "/treatments/cataract-surgery" },
    { label: "LASIK & SMILE", href: "/treatments/lasik-smile" },
    { label: "Retina", href: "/treatments/retina" },
    { label: "Glaucoma", href: "/treatments/glaucoma" },
  ] },
  { label: "Patient Services", href: "/suman-pharma", items: [
    { label: "Suman Pharma", href: "/suman-pharma" },
    { label: "Suman Opticals", href: "/suman-opticals" },
    { label: "Laboratory", href: "/laboratory" },
    { label: "Insurance & Cashless", href: "/insurance-cashless" },
    { label: "International Patients", href: "/international-patients" },
    { label: "Send a Query", href: "/queries" },
  ] },
  { label: "About", href: "/about", items: [
    { label: "About Nethradhama", href: "/about" },
    { label: "Education & Training", href: "/education" },
    { label: "Our Equipment", href: "/equipment" },
    { label: "News & Media", href: "/news-media" },
    { label: "Careers", href: "/careers" },
    { label: "Annual Reports", href: "/annual-report" },
    { label: "CME Events", href: "/cme-events" },
    { label: "Eye Donation", href: "/eye-donation" },
    { label: "Contact Us", href: "/contact-us" },
  ] },
];

const primaryLinks: MenuItem[] = [
  { label: "Doctors", href: "/doctors" },
  { label: "Locations", href: "/locations" },
  { label: "Blog", href: "/blog" },
];

const desktopLinkClass = "border-b-2 px-0 pt-4.5 pb-3.5 text-base font-semibold text-[#252d3c] transition-colors hover:border-orange hover:text-orange max-wide:text-xs";

function DesktopDropdown({ group, pathname }: { group: (typeof menuGroups)[number]; pathname: string }) {
  const active = pathname === group.href || group.items.some((item) => pathname === item.href);
  return (
    <div className="group/nav relative">
      <Link href={group.href} className={`${desktopLinkClass} flex items-center gap-1 ${active ? "border-orange text-orange" : "border-transparent"}`} aria-current={pathname === group.href ? "page" : undefined}>
        {group.label}<span className="text-[10px] transition-transform group-hover/nav:rotate-180" aria-hidden="true">▼</span>
      </Link>
      <div className="invisible absolute left-1/2 top-[calc(100%-2px)] z-40 w-64 -translate-x-1/2 translate-y-2 rounded-2xl border border-[#e1e7ed] bg-white p-2 opacity-0 shadow-[0_18px_50px_#00244325] transition-all duration-200 group-hover/nav:visible group-hover/nav:translate-y-0 group-hover/nav:opacity-100 group-focus-within/nav:visible group-focus-within/nav:translate-y-0 group-focus-within/nav:opacity-100">
        {group.items.map((item) => (
          <Link key={item.href} href={item.href} className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors hover:bg-[#fff0e6] hover:text-orange ${pathname === item.href ? "bg-[#fff0e6] text-orange" : "text-navy"}`}>
            {item.label}<span aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function MobileMenu() {
  const [open, setOpen] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", escape);
    requestAnimationFrame(() => closeButton.current?.focus());
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <div className="hidden max-tablet:block">
      <button
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen(true)}
        className="group grid h-11 w-11 place-items-center rounded-xl border border-[#dbe4ec] bg-[#f7f9fb] text-navy shadow-[0_5px_16px_#00244312] transition-colors hover:border-orange hover:bg-white"
      >
        <span className="sr-only">Open menu</span>
        <span className="grid gap-1.25" aria-hidden="true">
          <i className="block h-0.5 w-5 bg-current" />
          <i className="block h-0.5 w-5 bg-current" />
          <i className="block h-0.5 w-5 bg-current" />
        </span>
      </button>
      <div
        className={`fixed inset-0 z-50 transition-visibility duration-300 ${open ? "visible" : "invisible"}`}
        aria-hidden={!open}
      >
        <button
          type="button"
          tabIndex={open ? 0 : -1}
          aria-label="Close navigation menu"
          onClick={() => setOpen(false)}
          className={`absolute inset-0 border-0 bg-[#03182bb3] backdrop-blur-[3px] transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`absolute right-0 top-0 flex h-full w-[min(88vw,370px)] flex-col overflow-y-auto bg-[#f8fafc] shadow-[-20px_0_60px_#001a3540] transition-transform duration-300 ease-out ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="relative flex items-center justify-between overflow-hidden bg-white px-5 py-5 shadow-[0_1px_0_#dfe7ee] before:absolute before:inset-x-0 before:bottom-0 before:h-0.5 before:bg-[linear-gradient(90deg,#fe6700_0_28%,#002345_28%_100%)]">
            <Image
              src="/images/logo.webp"
              alt="Nethradhama"
              width={430}
              height={62}
              className="h-auto w-[176px]"
            />
            <button
              ref={closeButton}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid h-9 w-9 place-items-center rounded-xl border border-[#dce4eb] bg-ice text-2xl font-light leading-none text-navy transition-colors hover:border-orange hover:bg-orange hover:text-white"
            >
              ×
            </button>
          </div>
          <nav
            className="flex flex-1 flex-col px-4 py-5"
            aria-label="Mobile navigation"
          >
            <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-[.18em] text-orange">
              Explore Nethradhama
            </p>
            <div className="grid gap-2">
              {primaryLinks.map(({ label, href }, index) => (
                <Link
                  key={href}
                  className="group flex min-h-13 items-center justify-between rounded-xl border border-[#e4eaf0] bg-white px-3.5 py-3 text-[15px] font-bold text-navy shadow-[0_4px_12px_#00244308] transition-[transform,border-color,box-shadow] hover:translate-x-0.5 hover:border-[#ffc39c] hover:shadow-[0_7px_16px_#00244312]"
                  href={href}
                  onClick={() => setOpen(false)}
                >
                  <span className="flex items-center">
                    <small className="mr-3 grid h-6 w-6 place-items-center rounded-lg bg-[#fff0e6] text-[9px] font-bold text-orange">
                      0{index + 1}
                    </small>
                    {label}
                  </span>
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-ice text-sm transition-colors group-hover:bg-orange group-hover:text-white">
                    →
                  </span>
                </Link>
              ))}
              {menuGroups.map((group) => (
                <details key={group.label} className="group rounded-xl border border-[#e4eaf0] bg-white shadow-[0_4px_12px_#00244308]">
                  <summary className="flex cursor-pointer list-none items-center justify-between px-3.5 py-3 text-[15px] font-bold text-navy [&::-webkit-details-marker]:hidden">
                    {group.label}
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-ice text-xs transition-transform group-open:rotate-180">▼</span>
                  </summary>
                  <div className="grid gap-1 border-t border-[#e8edf2] p-2">
                    {group.items.map((item) => (
                      <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-sm font-semibold text-[#4b5c6d] hover:bg-[#fff0e6] hover:text-orange">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </details>
              ))}
            </div>
            <Link
              className="mt-5 flex items-center justify-center rounded-xl bg-orange px-5 py-3.5 text-[14px] font-bold text-white shadow-[0_10px_24px_#ff690035] transition-transform hover:-translate-y-0.5"
              href="/#appointment"
              onClick={() => setOpen(false)}
            >
              ▣ &nbsp; Book an appointment
            </Link>
            <div className="mt-auto pt-7">
              <p className="mb-2 px-1 text-[10px] font-bold uppercase tracking-[.15em] text-[#7d8c9c]">
                24-hour eye emergency
              </p>
              <a
                href="tel:+919845195898"
                className="flex items-center justify-between rounded-xl bg-[linear-gradient(135deg,#002345,#0c3b63)] px-4 py-3.5 text-[14px] font-bold text-white shadow-[0_10px_24px_#00234524]"
              >
                <span>☎ &nbsp; +91 98451 95898</span>
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/10">
                  →
                </span>
              </a>
              <p className="mb-0 mt-4 px-1 text-[11px] leading-[1.55] text-[#7d8c9c]">
                Specialist eye care across Karnataka since 1994.
              </p>
            </div>
          </nav>
        </aside>
      </div>
    </div>
  );
}

function MainNavigation() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Main navigation"
      className="flex items-center gap-7 ml-auto max-tablet:hidden"
    >
      <DesktopDropdown group={menuGroups[0]} pathname={pathname} />
      {primaryLinks.slice(0, 2).map(({ label, href }) => (
        <Link
          key={href}
          className={`${desktopLinkClass} ${pathname === href ? "border-orange text-orange" : "border-transparent"}`}
          href={href}
          aria-current={pathname === href ? "page" : undefined}
        >
          {label}
        </Link>
      ))}
      <DesktopDropdown group={menuGroups[1]} pathname={pathname} />
      <Link
        className={`${desktopLinkClass} ${pathname.startsWith("/blog") ? "border-orange text-orange" : "border-transparent"}`}
        href="/blog"
        aria-current={pathname.startsWith("/blog") ? "page" : undefined}
      >
        Blog
      </Link>
      <DesktopDropdown group={menuGroups[2]} pathname={pathname} />
    </nav>
  );
}

export function Header() {
  return (
    <>
      <div className="flex items-center justify-between gap-5 min-h-9 px-[var(--page-gutter)] bg-navy-deep text-[#bfcbd7] text-sm max-narrow:flex-wrap max-narrow:justify-center max-narrow:gap-1.5 max-narrow:py-1.5 max-narrow:text-[9px]">
        <span>Vision care par excellence · Serving patients since 1994</span>
        <span className="ml-auto max-narrow:ml-0 max-narrow:hidden">
          Enquiry: 080 2608 8000
        </span>
        <a
          className="self-stretch flex items-center px-4.5 bg-orange text-white font-bold max-narrow:px-2.5 max-narrow:py-[5px] max-narrow:rounded"
          href="tel:+919845195898"
        >
          ☎ &nbsp; Eye emergency: +91 98451 95898
        </a>
      </div>
      <header className="relative z-5 flex h-18 items-center justify-between gap-6 bg-white px-[var(--page-gutter)] max-narrow:min-h-[66px] max-narrow:h-auto max-narrow:py-2.5">
        <Link className="inline-flex shrink-0" href="/#top">
          <Image
            src="/images/logo.webp"
            alt="Nethradhama Super Speciality Eye Hospital"
            width={302}
            height={44}
            priority
            className="w-[214px] h-auto max-wide:w-[185px]"
          />
        </Link>
        <MainNavigation />
        <Link
          className={`${arrowButtonClass(false)} whitespace-nowrap ml-5.5 max-wide:text-xs max-wide:px-4 max-wide:ml-0 max-tablet:hidden`}
          href="/#appointment"
        >
          ▣ &nbsp; Book an appointment
        </Link>
        <MobileMenu />
      </header>
    </>
  );
}
