import Image from "next/image";

const steps: [string, string, string][] = [
  ["/images/cataract/process-appointment.jpg", "Make Appointment", "Medical dolor reprehender velit dolore fugiat"],
  ["/images/cataract/process-consultant.jpg", "Get Consultant", "Medical dolor reprehender velit dolore fugiat"],
  ["/images/cataract/process-treatment.jpg", "Take Treatment", "Medical dolor reprehender velit dolore fugiat"],
  ["/images/cataract/process-relief.jpg", "Get Relief", "Medical dolor reprehender velit dolore fugiat"],
];

export function WorkingProcess() {
  return (
    <section className="bg-navy px-[var(--page-gutter)] pb-24 pt-20 max-narrow:py-12">
      <div className="mx-auto mb-16 flex max-w-290 flex-wrap items-start justify-between gap-10">
        <div>
          <p className="mb-5 text-xl font-bold uppercase tracking-[0.05em] text-orange">
            Our Working Process
          </p>
          <h2 className="text-[clamp(28px,3.4vw,42px)] leading-[1.14] text-white">
            This Doctor Supporting
            <br />
            This Patient Work
          </h2>
        </div>
        <p className="max-w-102 pt-7 text-lg leading-[1.4] text-white">
          We are privileged to work with hundreds of future-thinking
          medial,including many of the world&rsquo;s top hardware, software,
          and brands,feel safe and comfortable in establishing.
        </p>
      </div>
      <div className="mx-auto grid max-w-290 grid-cols-4 gap-6 max-wide:grid-cols-2 max-narrow:grid-cols-1">
        {steps.map(([photo, title, desc]) => (
          <div key={title} className="relative pt-24">
            <div className="relative z-1 mx-auto size-49 overflow-hidden rounded-full border-8 border-white shadow-[0_0_30px_#17293605]">
              <Image src={photo} alt="" fill className="object-cover" sizes="197px" />
            </div>
            <div className="relative -mt-24 flex flex-col items-center gap-1.5 rounded-[11px] bg-white px-5 pb-9 pt-28 text-center before:absolute before:inset-x-0 before:top-0 before:h-1.25 before:rounded-t-[11px] before:bg-orange">
              <p className="text-2xl font-bold text-[#1c1d1d]">{title}</p>
              <p className="text-base text-[#555]">{desc}</p>
              <span className="mt-4 grid size-10.5 place-items-center rounded-full bg-orange">
                <Image src="/images/cataract/icon-step-arrow.svg" alt="" width={16} height={16} aria-hidden="true" />
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-9 flex items-center justify-center gap-2.5">
        <span className="h-2 w-10 rounded-full bg-orange" />
        <span className="h-2 w-6 rounded-full bg-[#d8e3eb]" />
        <span className="h-2 w-6 rounded-full bg-[#d8e3eb]" />
        <span className="h-2 w-6 rounded-full bg-[#d8e3eb]" />
      </div>
    </section>
  );
}
