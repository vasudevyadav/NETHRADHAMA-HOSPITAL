import Image from "next/image";
import Link from "next/link";
import { CameraIcon, PlayIcon } from "@heroicons/react/24/outline";
import { BookingLink, ContactButton, InsuranceButton, PolicyButton, textButtonClass } from "@/components/shared/interaction-provider";

const footerLinkClass = `${textButtonClass} block w-fit max-w-full mb-3.5 wrap-anywhere text-left max-narrow:mb-2`;

export function Footer() {
  return (
    <footer className="mx-6 mt-4 mb-6 rounded-[40px] bg-[#131d4b] px-[clamp(22px,3.3vw,48px)] pt-9 pb-5 [font-family:system-ui,sans-serif] text-[15px] text-[#bcc5db] max-tablet:mx-5 max-narrow:mx-3 max-narrow:rounded-[28px] max-narrow:pt-6 max-narrow:text-sm">
      <div className="grid grid-cols-[1.75fr_.95fr_.85fr_1.2fr_1fr] gap-8 max-tablet:grid-cols-[1.4fr_1fr_1fr] max-tablet:gap-7.5 max-narrow:grid-cols-2 max-narrow:gap-x-4 max-narrow:gap-y-5 max-narrow:[&_h3]:mb-2.5 max-narrow:[&_h3]:text-[13px]">
        <div className="min-w-0 max-tablet:col-span-full max-tablet:max-w-100">
          <Link className="inline-flex shrink-0" href="/#top">
            <Image src="/images/logo-white.webp" alt="Nethradhama Super Speciality Eye Hospital" width={362} height={49} className="w-[200px]" />
          </Link>
          <p className="leading-[1.5] mt-5">Super speciality eye hospital, caring for Karnataka&apos;s eyes for over 31 years.</p>
          <div className="flex gap-2.5 mt-5">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white hover:bg-orange"><CameraIcon className="size-4" aria-hidden="true" /></a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white hover:bg-orange"><PlayIcon className="size-4" aria-hidden="true" /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white hover:bg-orange">f</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white hover:bg-orange">in</a>
          </div>
        </div>
        <div className="min-w-0">
          <h3 className="text-white text-[15px] font-medium uppercase tracking-[.1em] mb-4.5">Treatments</h3>
          <Link className={footerLinkClass} href="/treatments/cataract-surgery">Cataract</Link>
          <BookingLink className={footerLinkClass} treatment="LASIK & Refractive Surgery">LASIK &amp; SMILE Pro</BookingLink>
          <BookingLink className={footerLinkClass} treatment="Retina & Uvea">Retina</BookingLink>
          <BookingLink className={footerLinkClass} treatment="Glaucoma">Glaucoma</BookingLink>
          <BookingLink className={footerLinkClass} treatment="Cornea & Dry Eye">Cornea</BookingLink>
          <BookingLink className={footerLinkClass} treatment="Children's Eye Care & Squint">Children&apos;s eyes</BookingLink>
        </div>
        <div className="min-w-0">
          <h3 className="text-white text-[15px] font-medium uppercase tracking-[.1em] mb-4.5">Patients</h3>
          <Link className={footerLinkClass} href="/#appointment">Book a visit</Link>
          <Link className={footerLinkClass} href="/#doctors">Find a doctor</Link>
          <InsuranceButton className={footerLinkClass}>Insurance</InsuranceButton>
          <Link className={footerLinkClass} href="/#stories">Patient stories</Link>
          <ContactButton className={footerLinkClass} title="Eye donation">Eye donation</ContactButton>
        </div>
        <div className="min-w-0">
          <h3 className="text-white text-[15px] font-medium uppercase tracking-[.1em] mb-4.5">Nethradhama</h3>
          <Link className={footerLinkClass} href="/about">About us</Link>
          <Link className={footerLinkClass} href="/#centres">Centres</Link>
          <Link className={footerLinkClass} href="/education">School of Optometry</Link>
          <ContactButton className={footerLinkClass} title="Shraddha Eye Care Trust">Shraddha Eye Care Trust</ContactButton>
          <ContactButton className={footerLinkClass} title="Careers">Careers</ContactButton>
        </div>
        <div className="min-w-0 max-narrow:col-span-full">
          <h3 className="text-white text-[15px] font-medium uppercase tracking-[.1em] mb-4.5">Contact</h3>
          <a className={footerLinkClass} href="tel:+918026088000">080 2608 8000</a>
          <a className={footerLinkClass} href="tel:+918048339999">080 4833 9999</a>
          <a className={footerLinkClass} href="mailto:care@nethradhama.org">care@nethradhama.org</a>
          <a className={footerLinkClass} href="tel:+919845195898">Emergency: 98451 95898</a>
        </div>
      </div>
      <div className="flex justify-between gap-6 border-t border-[#ffffff15] mt-7 pt-5 text-[13px] max-narrow:mt-4 max-narrow:flex-col max-narrow:gap-2 max-narrow:pt-3 max-narrow:leading-[1.6]">
        © Nethradhama Super Speciality Eye Hospital
        <div className="flex flex-wrap gap-5">
          <PolicyButton className={textButtonClass} policy="Privacy" />
          <PolicyButton className={textButtonClass} policy="Terms" />
          <ContactButton className={textButtonClass} title="Accessibility">Accessibility</ContactButton>
        </div>
      </div>
    </footer>
  );
}
