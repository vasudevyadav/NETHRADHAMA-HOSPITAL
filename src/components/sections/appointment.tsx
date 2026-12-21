"use client";

import { useId, useState } from "react";
import { ChatBubbleOvalLeftEllipsisIcon, CheckIcon, PhoneIcon, PlusIcon } from "@heroicons/react/24/outline";
import { useInteractions } from "@/components/shared/interaction-provider";

const specialities = [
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
const centres = ["Jayanagar, Bengaluru", "Rajajinagar, Bengaluru", "Indiranagar, Bengaluru", "Whitefield, Bengaluru", "Yelahanka, Bengaluru", "Mysuru", "Mangaluru", "Davangere"];
const tabs = ["Book an appointment", "Find a doctor", "Request a callback"] as const;

function EnquirySummary({ details }: { details: Record<string, string> }) {
  const [copied, setCopied] = useState(false);
  const summary = Object.entries(details).map(([key, value]) => `${key}: ${value}`).join("\n");
  return (
    <>
      <p>The care team will call to confirm your slot. No appointment has been booked yet.</p>
      <dl className="grid grid-cols-[130px_1fr] gap-3 rounded-xl p-5 bg-ice my-6 text-[15px]">
        {Object.entries(details).map(([key, value]) => (
          <div className="contents" key={key}>
            <dt className="font-bold">{key}</dt>
            <dd className="m-0">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap gap-3 mt-6">
        <a className="inline-flex items-center gap-2 rounded-full bg-orange px-5 py-2.5 text-sm font-bold text-white" href={`tel:+918026088000`}>Call 080 2608 8000</a>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full border border-navy px-5 py-2.5 text-sm font-bold text-navy"
          onClick={async () => { try { await navigator.clipboard.writeText(summary); setCopied(true); } catch { /* clipboard unavailable */ } }}
        >
          Copy details
        </button>
      </div>
      <p role="status" className="mt-3 text-sm">{copied ? "Enquiry details copied." : ""}</p>
    </>
  );
}

function BookingPanel() {
  const { open } = useInteractions();
  const [speciality, setSpeciality] = useState("");
  const [centre, setCentre] = useState("Jayanagar, Bengaluru");
  const [date, setDate] = useState("");
  const [mobile, setMobile] = useState("");
  return (
    <form
      className="grid grid-cols-[1fr_1fr_1fr_1fr_.78fr] gap-3 max-wide:grid-cols-2 max-narrow:grid-cols-1"
      onSubmit={(event) => {
        event.preventDefault();
        open({
          title: "Your appointment enquiry",
          content: <EnquirySummary details={{ Speciality: speciality || "Not specified", Centre: centre, "Preferred date": date || "Not specified", Mobile: mobile || "Not specified" }} />,
        });
      }}
    >
      <label className="block min-w-0 rounded-[18px] bg-[#f0f3f7] px-5 py-3">
        <span className="mb-1 block text-[11px] font-bold uppercase tracking-[.16em] text-[#7d899c]">Speciality</span>
        <select required value={speciality} onChange={(event) => setSpeciality(event.target.value)} className="w-full border-0 bg-transparent p-0 text-[15px] font-normal text-navy outline-none">
          <option value="" disabled>Select a speciality</option>
          {specialities.map((item) => <option key={item}>{item}</option>)}
        </select>
      </label>
      <label className="block min-w-0 rounded-[18px] bg-[#f0f3f7] px-5 py-3">
        <span className="mb-1 block text-[11px] font-bold uppercase tracking-[.16em] text-[#7d899c]">Centre</span>
        <select required value={centre} onChange={(event) => setCentre(event.target.value)} className="w-full border-0 bg-transparent p-0 text-[15px] font-normal text-navy outline-none">
          {centres.map((item) => <option key={item}>{item}</option>)}
        </select>
      </label>
      <label className="block min-w-0 rounded-[18px] bg-[#f0f3f7] px-5 py-3">
        <span className="mb-1 block text-[11px] font-bold uppercase tracking-[.16em] text-[#7d899c]">Preferred date</span>
        <input type="date" required value={date} onChange={(event) => setDate(event.target.value)} className="w-full border-0 bg-transparent p-0 text-[15px] font-normal text-navy outline-none" />
      </label>
      <label className="block min-w-0 rounded-[18px] bg-[#f0f3f7] px-5 py-3">
        <span className="mb-1 block text-[11px] font-bold uppercase tracking-[.16em] text-[#7d899c]">Mobile number</span>
        <input type="tel" required placeholder="+91" value={mobile} onChange={(event) => setMobile(event.target.value)} className="w-full border-0 bg-transparent p-0 text-[15px] font-normal text-navy outline-none placeholder:text-navy/80" />
      </label>
      <button type="submit" className="flex min-h-[64px] items-center justify-between gap-3 rounded-full bg-orange py-1.5 pl-6 pr-1.5 text-[14px] font-normal text-white whitespace-nowrap transition-[background-color,transform] hover:bg-[#d95300] hover:-translate-y-0.5 max-wide:col-span-2 max-narrow:col-span-1">
        Book appointment
        <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-navy" aria-hidden="true"><PlusIcon className="h-5 w-5 stroke-[2]" /></span>
      </button>
    </form>
  );
}

function FindDoctorPanel() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#e3e8ee] bg-[#f6f8fb] px-5 py-5">
      <p className="m-0 text-[15px] text-[#4a5a6b]">Browse specialists by condition, then enquire with your preferred doctor.</p>
      <a href="#doctors" className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white whitespace-nowrap">Find a doctor →</a>
    </div>
  );
}

function CallbackPanel() {
  const { open } = useInteractions();
  const [mobile, setMobile] = useState("");
  return (
    <form
      className="flex flex-wrap items-end gap-3.5"
      onSubmit={(event) => { event.preventDefault(); open({ title: "Callback requested", content: <EnquirySummary details={{ Mobile: mobile || "Not specified" }} /> }); }}
    >
      <label className="block min-w-0 flex-1 rounded-xl border border-[#e3e8ee] bg-[#f6f8fb] px-4 py-2.5">
        <span className="block text-[11px] font-bold uppercase tracking-[.06em] text-[#8795a6]">Mobile number</span>
        <input type="tel" required placeholder="+91" value={mobile} onChange={(event) => setMobile(event.target.value)} className="w-full border-0 bg-transparent p-0 text-[15px] font-semibold text-navy placeholder:text-navy/60" />
      </label>
      <button type="submit" className="rounded-full bg-orange px-7 py-3.5 text-[15px] font-bold text-white whitespace-nowrap transition-[background-color,transform] hover:bg-[#d95300] hover:-translate-y-0.5">Request callback</button>
    </form>
  );
}

export function Appointment() {
  const [active, setActive] = useState<(typeof tabs)[number]>("Book an appointment");
  const base = useId();
  return (
    <section className="relative z-2 mt-8 scroll-mt-6" id="appointment">
      <div className="rounded-[30px] bg-white px-[50px] py-8 shadow-[0_18px_50px_#06234410] max-tablet:px-7 max-narrow:rounded-[26px] max-narrow:p-5">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="min-w-0">
            <h2 className="mb-1 text-[clamp(27px,2.2vw,32px)] font-normal text-navy">Book an appointment</h2>
            <p className="mb-0 text-[16px] text-[#667489]">Choose a speciality and centre. We&apos;ll confirm your slot by phone.</p>
          </div>
          <div role="tablist" aria-label="Appointment options" className="flex rounded-full bg-[#eef1f5] p-1 max-w-full min-w-0 max-narrow:w-full max-narrow:flex-nowrap max-narrow:overflow-x-auto max-narrow:overscroll-x-contain max-narrow:rounded-2xl">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                id={`${base}-${tab}`}
                aria-selected={active === tab}
                onClick={() => setActive(tab)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-[14px] font-normal whitespace-nowrap transition-colors ${active === tab ? "bg-[#263b8d] text-white shadow-sm" : "text-[#273757] hover:text-navy"}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          {active === "Book an appointment" && <BookingPanel />}
          {active === "Find a doctor" && <FindDoctorPanel />}
          {active === "Request a callback" && <CallbackPanel />}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-[13px] text-[#53617a]">
          <ul className="flex flex-wrap gap-5 list-none p-0 m-0">
            <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 shrink-0 stroke-[2.5] text-[#1484d1]" /> ₹100 one-time registration for new patients</li>
            <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 shrink-0 stroke-[2.5] text-[#1484d1]" /> Cashless insurance accepted</li>
            <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 shrink-0 stroke-[2.5] text-[#1484d1]" /> Open 7 days a week</li>
          </ul>
          <p className="m-0 flex flex-wrap items-center gap-x-2 gap-y-1">
            Prefer to talk? <a className="inline-flex items-center gap-1.5 font-bold text-navy" href="tel:+918026088000"><PhoneIcon className="h-4 w-4 text-[#1484d1]" />080 2608 8000</a>
            {" "}·{" "}
            <a className="inline-flex items-center gap-1.5 font-bold text-navy" href="https://wa.me/919900242824" target="_blank" rel="noreferrer"><ChatBubbleOvalLeftEllipsisIcon className="h-4 w-4 text-[#1484d1]" />WhatsApp</a>
          </p>
        </div>
      </div>
    </section>
  );
}
