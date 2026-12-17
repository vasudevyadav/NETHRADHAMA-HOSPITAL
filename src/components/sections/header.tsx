"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRightIcon, PhoneIcon } from "@heroicons/react/24/outline";
import { InfoButton, InsuranceButton, ContactLinks } from "@/components/shared/interaction-provider";

type NavItem = { label: string; href: string };

const navItems: NavItem[] = [
  { label: "Home", href: "/#top" },
  { label: "About us", href: "/about" },
  { label: "Treatments & Specialties", href: "/treatments" },
  { label: "Services", href: "/equipment" },
  { label: "Find a Doctor", href: "/#doctors" },
  { label: "Locations / Eye Hospitals", href: "/#centres" },
  { label: "Academics & Training", href: "/education" },
];

function UtilityBar() {
  return (
    <div className="flex items-center gap-5 min-h-10 px-[var(--page-gutter)] bg-orange text-white text-[13px] font-semibold max-wide:gap-3.5 max-tablet:hidden">
      <a className="flex items-center gap-2 shrink-0" href="tel:+919845195898">
        <PhoneIcon className="h-4 w-4" aria-hidden="true" /> Emergency Line · 98451 95898
      </a>
      <nav className="flex items-center gap-5 ml-auto max-wide:gap-3.5 max-wide:text-[12px]" aria-label="Patient services">
        <Link className="hover:underline underline-offset-4" href="/#appointment">Book Appointment</Link>
        <InfoButton
          className="hover:underline underline-offset-4"
          title="Pledge Eyes / Eye Donation"
          content={<><p>Pledging your eyes with Shraddha Eye Bank can help restore someone&apos;s sight through corneal transplant.</p><ContactLinks /></>}
        >
          Pledge Eyes / Eye Donation
        </InfoButton>
        <InsuranceButton className="hover:underline underline-offset-4">Insurance &amp; Cashless</InsuranceButton>
        <InfoButton
          className="hover:underline underline-offset-4"
          title="International Patients"
          content={<><p>Our international patient desk assists with travel planning, treatment estimates and visa documentation.</p><ContactLinks /></>}
        >
          International Patients
        </InfoButton>
        <InfoButton
          className="hover:underline underline-offset-4"
          title="Order Spectacles Online"
          content={<><p>Browse and order eyewear through Suman Opticals.</p><ContactLinks /></>}
        >
          Order Spectacles Online
        </InfoButton>
      </nav>
      <InfoButton
        className="shrink-0 rounded-full border border-white/50 px-3 py-1 text-[12px] font-bold"
        title="Choose your language"
        content={<p>Kannada and other regional languages are not available on this page yet. Contact the care team for assistance in your preferred language.</p>}
      >
        EN · ಕನ್ನಡ ▾
      </InfoButton>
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
          <div className="relative flex items-center justify-between overflow-hidden bg-white px-5 py-5 shadow-[0_1px_0_#dfe7ee]">
            <Image src="/images/logo.webp" alt="Nethradhama" width={430} height={62} className="h-auto w-[176px]" />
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
          <nav className="flex flex-1 flex-col gap-2 px-4 py-5" aria-label="Mobile navigation">
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                className="group flex min-h-13 items-center justify-between rounded-xl border border-[#e4eaf0] bg-white px-3.5 py-3 text-[15px] font-bold text-navy shadow-[0_4px_12px_#00244308] transition-[transform,border-color,box-shadow] hover:translate-x-0.5 hover:border-[#ffc39c] hover:shadow-[0_7px_16px_#00244312]"
                href={item.href}
                onClick={() => setOpen(false)}
              >
                <span className="flex items-center">
                  <small className="mr-3 grid h-6 w-6 place-items-center rounded-lg bg-[#fff0e6] text-[9px] font-bold text-orange">
                    0{index + 1}
                  </small>
                  {item.label}
                </span>
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-ice text-sm transition-colors group-hover:bg-orange group-hover:text-white">→</span>
              </Link>
            ))}
            <Link
              className="mt-3 flex items-center justify-center rounded-xl bg-orange px-5 py-3.5 text-[14px] font-bold text-white shadow-[0_10px_24px_#ff690035] transition-transform hover:-translate-y-0.5"
              href="/#appointment"
              onClick={() => setOpen(false)}
            >
              Book a visit
            </Link>
            <div className="mt-auto pt-7">
              <p className="mb-2 px-1 text-[10px] font-bold uppercase tracking-[.15em] text-[#7d8c9c]">24-hour eye emergency</p>
              <a href="tel:+919845195898" className="flex items-center justify-between rounded-xl bg-[linear-gradient(135deg,#002345,#0c3b63)] px-4 py-3.5 text-[14px] font-bold text-white shadow-[0_10px_24px_#00234524]">
                <span>☎ &nbsp; +91 98451 95898</span>
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/10">→</span>
              </a>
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
    <nav aria-label="Main navigation" className="ml-9 flex items-center gap-6 [font-family:Arial,sans-serif] max-wide:ml-5 max-wide:gap-4 max-wide:text-[13px] max-tablet:hidden">
      {navItems.map((item) => {
        const active = pathname === item.href || (item.href.startsWith("/") && !item.href.includes("#") && pathname.startsWith(item.href) && item.href !== "/");
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`whitespace-nowrap border-b-2 pb-1 text-[14px] font-normal transition-colors hover:border-orange hover:text-orange ${active ? "border-orange text-orange" : "border-transparent text-[#252d3c]"}`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  return (
    <>
      <UtilityBar />
      <header className={`${isHome ? "absolute left-[max(64px,calc((100vw-1312px)/2))] right-[max(64px,calc((100vw-1312px)/2))] top-[76px] rounded-full pl-7 pr-3 shadow-[0_12px_34px_#001a3526] max-tablet:left-9 max-tablet:right-9 max-tablet:top-[70px] max-narrow:left-5 max-narrow:right-5 max-narrow:top-[66px]" : "relative px-[var(--page-gutter)] shadow-[0_1px_0_#e7ecf1]"} z-20 flex h-16 items-center justify-between gap-5 bg-white max-narrow:min-h-[60px] max-narrow:h-auto max-narrow:px-4 max-narrow:py-2.5`}>
        <Link className="inline-flex shrink-0" href="/#top">
          <Image
            src="/images/logo.webp"
            alt="Nethradhama Super Speciality Eye Hospital"
            width={302}
            height={44}
            priority
            className="h-auto w-[170px] max-wide:w-[150px] max-narrow:w-[166px]"
            style={{ width: 170, height: "auto" }}
          />
        </Link>
        <MainNavigation />
        <Link className="ml-auto inline-flex h-11 items-center gap-3 whitespace-nowrap rounded-full bg-orange py-1.5 pl-5 pr-1.5 text-[14px] font-normal text-white max-tablet:hidden" href="/#appointment">
          Book a visit
          <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-navy" aria-hidden="true"><ArrowUpRightIcon className="h-4 w-4 stroke-[2]" /></span>
        </Link>
        <MobileMenu />
      </header>
    </>
  );
}
