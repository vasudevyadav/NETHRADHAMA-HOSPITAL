import Image from "next/image";
import Link from "next/link";

const featureCards: [string, string, string][] = [
  [
    "/images/treatments/icon-eye.svg",
    "Patient Support",
    "Our compassionate team is here to guide you through every step of your eye care journey with personalised attention.",
  ],
  [
    "/images/treatments/icon-stethoscope.svg",
    "Doctor Support",
    "Our experienced ophthalmologists provide expert diagnosis and treatment tailored to your unique vision needs.",
  ],
];

export function AboutTreatments() {
  return (
    <section
      id="about-treatments"
      className="scroll-mt-6 bg-navy px-[var(--page-gutter)] py-20 max-narrow:py-12"
    >
      <div className="mx-auto grid max-w-300 grid-cols-[1fr_1fr] items-center gap-16 max-tablet:grid-cols-1">
        <div className="relative h-[440px] max-tablet:h-[360px] max-narrow:h-[300px]">
          <Image
            src="/images/treatments/hospital-building.jpg"
            alt="Nethradhama Super Speciality Eye Hospital building"
            width={463}
            height={418}
            className="absolute left-[2%] top-0 h-[64%] w-[82%] rounded-[22px] object-cover shadow-[0_20px_40px_#00000040]"
          />
          <Image
            src="/images/treatments/eye-exam.jpg"
            alt="Ophthalmologist examining a patient"
            width={450}
            height={262}
            className="absolute bottom-0 right-0 h-[42%] w-[80%] rounded-[22px] object-cover shadow-[0_20px_40px_#00000040]"
          />
          <div className="absolute left-[6%] top-[46%] grid size-37 place-items-center rounded-2xl bg-[#fff0e6] text-center shadow-[0_20px_30px_#00000030]">
            <div>
              <p className="text-[42px] font-bold leading-none text-orange">Eye</p>
              <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.1em] text-navy">
                Patient-first
              </p>
              <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-navy">
                Care
              </p>
            </div>
          </div>
        </div>
        <div>
          <p className="mb-4 flex items-center gap-3 text-base font-bold uppercase tracking-[0.14em] text-orange">
            <span className="inline-block h-0.5 w-8 shrink-0 bg-current" />
            About Nethradhama
          </p>
          <h2 className="mb-5 text-[clamp(28px,3.4vw,42px)] leading-[1.1] text-white">
            Personalised Eye Care.{" "}
            <span className="text-orange">Support</span> at Every Step.
          </h2>
          <p className="mb-8 max-w-145 text-base leading-[1.7] text-white/85">
            We are privileged to work with dedicated eye care specialists and
            advanced optical technology to help every patient see clearly and
            live comfortably.
          </p>
          <div className="mb-8 grid grid-cols-2 gap-5 max-narrow:grid-cols-1">
            {featureCards.map(([icon, title, body]) => (
              <div
                key={title}
                className="rounded-[10px] bg-white p-4 shadow-[0_4px_8px_#06234420]"
              >
                <div className="mb-2 flex items-center gap-2.5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-[18px] bg-[#fff0e8]">
                    <Image src={icon} alt="" width={20} height={20} aria-hidden="true" />
                  </span>
                  <p className="text-base font-bold text-navy">{title}</p>
                </div>
                <p className="text-[13px] leading-[1.6] text-[#666]">{body}</p>
              </div>
            ))}
          </div>
          <div className="mb-8 flex items-center gap-4 rounded-lg border-l-4 border-orange bg-navy px-4 py-3.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-2xl bg-orange">
              <Image src="/images/treatments/icon-info.svg" alt="" width={18} height={18} aria-hidden="true" />
            </span>
            <p className="text-[15px] leading-[1.6] text-white">
              There are many advanced eye care services available. Our
              specialist team is ready to provide the care you deserve.{" "}
              <a href="#specialist-services" className="font-bold text-orange">
                READ MORE »
              </a>
            </p>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-3.5 rounded-full bg-orange py-2.5 pl-2.5 pr-7 text-[15px] font-bold text-white transition-transform duration-200 [@media(hover:hover)]:hover:-translate-y-0.5 active:translate-y-px motion-reduce:transition-none"
          >
            <Image src="/images/treatments/icon-arrow-circle-right.svg" alt="" width={36} height={36} aria-hidden="true" />
            More About Us
          </Link>
        </div>
      </div>
    </section>
  );
}
