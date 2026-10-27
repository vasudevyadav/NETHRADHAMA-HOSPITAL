import Image from "next/image";
import Link from "next/link";
import { BookingLink, ContactButton, InsuranceButton, PolicyButton, textButtonClass } from "@/components/shared/interaction-provider";

const footerLinkClass = `${textButtonClass} block mb-3`;

export function Footer() {
  return (
    <footer className="grid grid-cols-[1.6fr_1fr_1fr_1.4fr] gap-12 bg-[#041628] px-[var(--page-gutter)] py-14 text-[15px] text-[#929daa] max-tablet:grid-cols-[1.4fr_1fr_1fr] max-tablet:gap-7.5 max-narrow:grid-cols-2 max-narrow:gap-x-4.5 max-narrow:gap-y-7 max-narrow:py-12.5">
      <div className="min-w-0 max-tablet:col-span-full max-tablet:max-w-100">
        <Link className="inline-flex shrink-0" href="/#top"><Image src="/images/logo-white.webp" alt="Nethradhama Super Speciality Eye Hospital" width={362} height={49} className="w-63.5" /></Link>
        <p className="leading-[1.4] mt-5">Specialist eye care across Karnataka, guided by the mission &apos;Vision care par excellence.&apos;</p>
        <p className="leading-[1.4] mt-5 text-[#d8e0e7]"><a href="mailto:care@nethradhama.org">✉ &nbsp; care@nethradhama.org</a></p>
        <p className="leading-[1.4] mt-5 text-[#d8e0e7]"><a href="tel:+918026088000">☎ &nbsp; 080 2608 8000</a></p>
      </div>
      <div className="min-w-0">
        <Link href="/treatments" className="block text-white text-lg mb-4.5 hover:text-orange">Treatments</Link>
        <Link className={footerLinkClass} href="/treatments/cataract-surgery">Cataract</Link>
        <BookingLink className={footerLinkClass} treatment="LASIK & SMILE">LASIK &amp; SMILE</BookingLink>
        <BookingLink className={footerLinkClass} treatment="Retina">Retina</BookingLink>
        <BookingLink className={footerLinkClass} treatment="Glaucoma">Glaucoma</BookingLink>
        <BookingLink className={footerLinkClass} treatment="Children's eye care">Children&apos;s eye care</BookingLink>
      </div>
      <div className="min-w-0">
        <h3 className="text-white text-lg mb-4.5">Plan your visit</h3>
        <Link className={footerLinkClass} href="/#doctors">Find a doctor</Link>
        <Link className={footerLinkClass} href="/#locations">Find a hospital</Link>
        <Link className={footerLinkClass} href="/#appointment">Book appointment</Link>
        <InsuranceButton className={footerLinkClass}>Insurance &amp; cashless</InsuranceButton>
        <Link className={footerLinkClass} href="/#emergency">Emergency eye care</Link>
      </div>
      <div className="min-w-0 max-narrow:col-span-full">
        <h3 className="text-white text-lg mb-4.5">Nethradhama</h3>
        <Link className={footerLinkClass} href="/about">About</Link>
        <ContactButton className={footerLinkClass} title="Awards">Awards</ContactButton>
        <Link className={footerLinkClass} href="/equipment">Eye-care technology</Link>
        <Link className={footerLinkClass} href="/education">Education &amp; research</Link>
        <ContactButton className={footerLinkClass} title="Careers">Careers</ContactButton>
        <ContactButton className={footerLinkClass} title="Contact">Contact</ContactButton>
      </div>
      <div className="flex justify-between gap-6 col-span-full border-t border-[#ffffff15] pt-9 text-[13px] max-narrow:flex-col max-narrow:leading-[1.6]">
        © 2026 Nethradhama. Homepage redesign concept.
        <div className="flex flex-wrap gap-5">
          <ContactButton className={textButtonClass} title="Social channels">Social channels</ContactButton>
          <PolicyButton className={textButtonClass} policy="Privacy" />
          <PolicyButton className={textButtonClass} policy="Terms" />
        </div>
      </div>
    </footer>
  );
}
