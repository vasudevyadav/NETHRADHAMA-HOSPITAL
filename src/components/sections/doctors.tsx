"use client";

import { Eyebrow } from "@/components/shared/eyebrow";
import { InfoButton, BookingLink, DetailDirectory, DetailArticle, useInteractions } from "@/components/shared/interaction-provider";
import { arrowButtonClass } from "@/components/shared/arrow-button";

const doctors = [
  { name: "Prof. Dr. Sri Ganesh", role: "Chairman & Managing Director, Phaco & Refractive Consultant", image: "/portrait.png", concern: "Cataract care", theme: "light" as const },
  { name: "Dr. Suman Shree Ramaswamy", role: "CEO & Director, HOD Anaesthesiology", image: "/portrait%20(1).png", concern: "I am not sure", theme: "light" as const },
  { name: "Dr. Supriya Sriganesh", role: "Executive Director, Phaco & Refractive Surgeon", image: "/portrait%20(2).png", concern: "LASIK & SMILE", theme: "dark" as const },
];

function DoctorDetails({ doctor }: { doctor: typeof doctors[number] }) {
  return <>
    <p>{doctor.role}</p>
    <p>Choose your preferred hospital and consultation type to enquire about an appointment with {doctor.name}.</p>
    <BookingLink className={arrowButtonClass(false)} doctor={doctor.name} treatment={doctor.concern}>Enquire about an appointment →</BookingLink>
  </>;
}

function DoctorCards() {
  const { open } = useInteractions();
  return (
    <div className="grid grid-cols-3 gap-16.25 mt-7 pr-6.25 max-wide:gap-8.75 max-tablet:gap-5 max-tablet:pr-0 max-narrow:grid-cols-1 max-narrow:gap-7 min-[621px]:max-tablet:gap-4">
      {doctors.map((doctor) => (
        <article
          key={doctor.name}
          className="relative h-99 rounded-2xl bg-cover bg-top transition-transform duration-200 [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:shadow-[0_18px_28px_#00244320] motion-reduce:transition-none max-tablet:h-80 max-narrow:h-107.5"
          style={{ backgroundImage: `url('${doctor.image}')` }}
        >
          <div className={`absolute bottom-7 left-[14%] w-[98%] rounded-xl p-3 shadow-[0_14px_24px_#18314410] max-tablet:left-[5%] max-tablet:w-[90%] max-tablet:p-2.5 max-tablet:bottom-3 max-narrow:left-[8%] max-narrow:w-[88%] max-narrow:bottom-5 max-narrow:p-4 min-[621px]:max-tablet:px-2.5 min-[621px]:max-tablet:py-3 ${doctor.theme === "dark" ? "bg-navy border border-white" : "bg-white"}`}>
            <b className={`block font-bold text-[17px] tracking-[-0.03em] max-tablet:text-sm min-[621px]:max-tablet:text-[13px] min-[621px]:max-tablet:break-words ${doctor.theme === "dark" ? "text-white" : "text-[#202020]"}`}>{doctor.name.toUpperCase()}</b>
            <span className={`block text-sm leading-[1.2] mt-2 max-tablet:text-xs ${doctor.theme === "dark" ? "text-white" : "text-[#7b8393]"}`}>{doctor.role}</span>
            <button type="button" className="inline-block mt-2.25 px-3 py-1.5 border border-white rounded-3xl bg-orange text-white text-sm font-bold cursor-pointer" onClick={() => open({ title: doctor.name, content: <DoctorDetails doctor={doctor} /> })}>View Profile →<span className="sr-only"> {doctor.name}</span></button>
          </div>
        </article>
      ))}
    </div>
  );
}

function TeamButton() {
  return <InfoButton className={arrowButtonClass(false)} title="Meet the specialists" content={<DetailDirectory>{doctors.map((doctor) => <DetailArticle title={doctor.name} key={doctor.name}><DoctorDetails doctor={doctor} /></DetailArticle>)}</DetailDirectory>}>View All Team</InfoButton>;
}

export function Doctors() {
  return (
    <section className="bg-cream pt-15 pb-19 px-[var(--page-gutter)] scroll-mt-6" id="doctors">
      <div className="flex justify-between items-center gap-7.5 max-tablet:flex-wrap">
        <div className="min-w-0">
          <Eyebrow className="max-tablet:mb-5">Meet the specialists</Eyebrow>
          <h2 className="mb-4">Find Expertise For Your Specific Eye Concern.</h2>
          <p className="text-[#555c62] text-base max-w-[720px]">Get personalized eye care plans from our experienced ophthalmologists with ongoing support from our specialist team to protect and restore your vision.</p>
        </div>
        <TeamButton />
      </div>
      <DoctorCards />
    </section>
  );
}
