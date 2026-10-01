"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/shared/eyebrow";
import { ArrowButton } from "@/components/shared/arrow-button";
import { outlineButtonClass } from "@/components/shared/outline-button";
import { textButtonClass, useInteractions } from "@/components/shared/interaction-provider";

const concerns = [
  "General Eye Care",
  "Cataract",
  "LASIK & Refractive Surgery",
  "Retina & Uvea",
  "Cornea & Dry Eye",
  "Children's Eye Care & Squint",
  "Glaucoma",
  "Eyelid, Orbit & Aesthetics",
  "Neuro-Ophthalmology",
  "I am not sure",
];
const hospitalNames = ["Jayanagar", "Rajajinagar", "Indiranagar", "Whitefield"];

function AppointmentEnquiry({ details }: { details: { treatment: string; location: string; consultation: string; doctor?: string } }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const summary = `Appointment enquiry\nConcern: ${details.treatment}\nBranch: ${details.location}\nConsultation: ${details.consultation}${details.doctor ? `\nPreferred doctor: ${details.doctor}` : ""}`;
  return <>
    <p>Contact the care team to check availability and confirm your appointment. No appointment has been booked yet.</p>
    <dl className="grid grid-cols-[130px_1fr] gap-3 rounded-xl p-5 bg-ice my-6 text-[15px] max-narrow:grid-cols-1 max-narrow:gap-1.25">
      <dt className="font-bold">Concern</dt><dd className="m-0 max-narrow:mb-2.5">{details.treatment}</dd>
      <dt className="font-bold">Branch</dt><dd className="m-0 max-narrow:mb-2.5">{details.location}</dd>
      <dt className="font-bold">Consultation</dt><dd className="m-0 max-narrow:mb-2.5">{details.consultation}</dd>
      {details.doctor && <><dt className="font-bold">Preferred doctor</dt><dd className="m-0 max-narrow:mb-2.5">{details.doctor}</dd></>}
    </dl>
    <div className="flex flex-wrap gap-3 mt-6 max-narrow:flex-col max-narrow:items-stretch">
      <ArrowButton compact href={`mailto:care@nethradhama.org?subject=${encodeURIComponent(`Appointment enquiry — ${details.location}`)}&body=${encodeURIComponent(summary)}`}>Email this enquiry</ArrowButton>
      <a className={outlineButtonClass} href="tel:+918026088000">Call the care team</a>
      <button type="button" className={outlineButtonClass} onClick={async () => { try { await navigator.clipboard.writeText(summary); setCopied(true); setCopyError(false); } catch { setCopyError(true); } }}>Copy details</button>
    </div>
    <p role="status">{copied ? "Enquiry details copied." : copyError ? "Copy is unavailable in this browser. You can select the details above or use Email this enquiry." : ""}</p>
  </>;
}

function AppointmentForm() {
  const { booking, selectBooking, open } = useInteractions();
  const [consultation, setConsultation] = useState("");
  return (
    <form
      className="self-center bg-white text-ink rounded-3xl px-7.5 pt-7.5 pb-4 max-tablet:max-w-[650px] max-tablet:w-full max-narrow:px-4.5 max-narrow:py-6 max-narrow:rounded-[20px]"
      onSubmit={(event) => {
        event.preventDefault();
        const details = { treatment: booking.treatment || "", location: booking.location || "", consultation, doctor: booking.doctor };
        open({ title: "Your appointment enquiry", content: <AppointmentEnquiry details={details} /> });
      }}
    >
      <h3 className="text-[23px] mb-6 max-narrow:text-xl">♙ &nbsp; What do you need help with?</h3>
      <label className="block min-w-0 text-[13px] font-bold">
        <span className="sr-only">Concern or treatment</span>
        <select className="w-full border border-[#d6e0eb] rounded-xl px-3.5 py-4.25 bg-[#f6f8fb] text-[#294563] text-[15px] font-normal" name="treatment" required value={booking.treatment || ""} onChange={(event) => selectBooking({ treatment: event.target.value })}>
          <option value="" disabled>Choose a concern or treatment</option>
          {concerns.map((item) => <option key={item}>{item}</option>)}
        </select>
      </label>
      <div className="grid grid-cols-2 gap-4 mt-4 max-narrow:grid-cols-1">
        <label className="block min-w-0 text-[13px] font-bold">
          <span className="block mb-2">Preferred location</span>
          <select className="w-full border border-[#d6e0eb] rounded-xl px-3.5 py-4.25 bg-[#f6f8fb] text-[#294563] text-[15px] font-normal" name="location" required value={booking.location || ""} onChange={(event) => selectBooking({ location: event.target.value })}>
            <option value="" disabled>Choose a branch</option>
            {hospitalNames.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="block min-w-0 text-[13px] font-bold">
          <span className="block mb-2">Type of consultation</span>
          <select className="w-full border border-[#d6e0eb] rounded-xl px-3.5 py-4.25 bg-[#f6f8fb] text-[#294563] text-[15px] font-normal" name="consultation" required value={consultation} onChange={(event) => setConsultation(event.target.value)}>
            <option value="" disabled>Select consultation type</option>
            <option>In-person</option>
            <option>Video consultation</option>
          </select>
        </label>
      </div>
      {booking.doctor && <p className="mt-4.5 mb-0 text-navy text-[13px]">Preferred doctor: {booking.doctor} <button type="button" className={`${textButtonClass} ml-2 text-[#be4e00] underline`} onClick={() => selectBooking({ doctor: undefined })}>Clear</button></p>}
      <button type="submit" className="block w-fit max-w-full mx-auto mt-4 px-[45px] py-4.25 border-0 rounded-full bg-orange shadow-[0_12px_20px_#ff690030] text-white text-lg font-bold [@media(hover:hover)]:hover:bg-[#d95300] [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:shadow-[0_8px_18px_#ff69002b] active:translate-y-px transition-[background-color,transform,box-shadow] duration-200 motion-reduce:transition-none max-narrow:w-full max-narrow:px-2.5 max-narrow:py-4 max-narrow:text-base">▣ &nbsp; Enquire about appointments</button>
    </form>
  );
}

export function Appointment() {
  return (
    <section className="grid grid-cols-[1fr_1.12fr] gap-9 lg:py-16.5 py-12 px-[var(--page-gutter)] bg-navy text-white max-tablet:grid-cols-1 scroll-mt-6" id="appointment">
      <div className="self-center min-w-0">
        <Eyebrow>Appointments</Eyebrow>
        <h2 className="text-[clamp(28px,2.85vw,40px)]">Book With the Eye Specialist<br />In a Few Simple Steps.</h2>
        <p className="text-base text-[#dbe4ec] max-w-[530px] max-tablet:max-w-none">Cataract, LASIK, retina, glaucoma, cornea or children&apos;s eye care. Choose the specialist, the branch and a time that suits you.</p>
        {/* <div className="flex gap-3.5 items-center mt-5 pt-4.5 border-t border-[#ffffff20] text-[#44caca]">ⓘ <span className="text-xs leading-[1.45] text-[#92a9bc]">Choose your preferences to prepare an enquiry. The care team will confirm availability and your appointment.</span></div> */}
      </div>
      <AppointmentForm />
    </section>
  );
}
