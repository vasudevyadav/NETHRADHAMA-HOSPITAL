import Image from "next/image";
import Link from "next/link";

type Card = {
  num: string;
  icon: string;
  title: string;
  desc: string;
  cta: string;
  href: string;
};

const cards: Card[] = [
  {
    num: "01",
    icon: "/images/treatments/icon-crosshair.svg",
    title: "Cataract care",
    desc: "Evaluation, lens counselling and advanced cataract surgery options.",
    cta: "Explore cataract care",
    href: "/treatments/cataract-surgery",
  },
  {
    num: "02",
    icon: "/images/treatments/icon-scan-face.svg",
    title: "LASIK & SMILE",
    desc: "Personalised assessment for laser vision-correction procedures.",
    cta: "Explore vision correction",
    href: "/treatments/lasik-smile",
  },
  {
    num: "03",
    icon: "/images/treatments/icon-eye-care.svg",
    title: "Retina",
    desc: "Diagnosis and specialist management for retinal conditions.",
    cta: "Explore retina care",
    href: "/treatments/retina",
  },
  {
    num: "04",
    icon: "/images/treatments/icon-eye-care.svg",
    title: "Glaucoma",
    desc: "Screening, monitoring and treatment designed to protect sight.",
    cta: "Explore glaucoma care",
    href: "/treatments/glaucoma",
  },
  {
    num: "05",
    icon: "/images/treatments/icon-clinical-care.svg",
    title: "Cornea",
    desc: "Specialist care for corneal disease, injury and transplantation.",
    cta: "Explore cornea care",
    href: "/treatments/cornea",
  },
  {
    num: "06",
    icon: "/images/treatments/icon-specialist.svg",
    title: "Children's eye care",
    desc: "Gentle diagnosis and treatment for paediatric and squint conditions.",
    cta: "Explore paediatric care",
    href: "/treatments/childrens-eye-care",
  },
  {
    num: "02",
    icon: "/images/treatments/icon-scan-face.svg",
    title: "PRK Eye Surgery",
    desc: "Personalised assessment for laser vision-correction procedures.",
    cta: "Explore vision correction",
    href: "/treatments/prk-eye-surgery",
  },
  {
    num: "02",
    icon: "/images/treatments/icon-scan-face.svg",
    title: "Myopia Treatment",
    desc: "Personalised assessment for laser vision-correction procedures.",
    cta: "Explore vision correction",
    href: "/treatments/myopia-treatment",
  },
  {
    num: "06",
    icon: "/images/treatments/icon-specialist.svg",
    title: "Squint Eyes",
    desc: "Gentle diagnosis and treatment for paediatric and squint conditions.",
    cta: "Explore paediatric care",
    href: "/treatments/squint-eyes",
  },
  {
    num: "03",
    icon: "/images/treatments/icon-eye-care.svg",
    title: "MICS Cataract Surgery",
    desc: "Diagnosis and specialist management for retinal conditions.",
    cta: "Explore retina care",
    href: "/treatments/mics-cataract-surgery",
  },
  {
    num: "04",
    icon: "/images/treatments/icon-eye-care.svg",
    title: "Laser Vision Correction",
    desc: "Screening, monitoring and treatment designed to protect sight.",
    cta: "Explore glaucoma care",
    href: "/treatments/laser-vision-correction",
  },
  {
    num: "05",
    icon: "/images/treatments/icon-clinical-care.svg",
    title: "Implantable Contact Lens",
    desc: "Specialist care for corneal disease, injury and transplantation.",
    cta: "Explore cornea care",
    href: "/treatments/implantable-contact-lens",
  },
];

export function SpecialistServices() {
  return (
    <section
      id="specialist-services"
      className="scroll-mt-6 bg-ice px-[var(--page-gutter)] py-20 max-narrow:py-12"
    >
      <div className="mx-auto max-w-300">
        <p className="mb-2 flex items-center gap-3 text-base font-bold uppercase tracking-[0.14em] text-orange">
          <span className="inline-block h-0.5 w-10 shrink-0 bg-current" />
          Specialist Services
        </p>
        <h2 className="mb-12 text-[clamp(26px,3.4vw,40px)] leading-[1.1] tracking-[-0.02em] text-navy">
          Care For Every Stage Of <span className="text-orange">Your Vision.</span>
        </h2>
        <div className="grid grid-cols-3 gap-4.5 max-tablet:grid-cols-2 max-narrow:grid-cols-1">
          {cards.map((card, index) => (
            <Link
              href={card.href}
              key={`${card.title}-${index}`}
              className="group flex flex-col justify-between rounded-[18px] border border-[#dce3eb] bg-white p-6 shadow-[0_8px_24px_#06234409] transition-[transform,background-color,border-color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-orange [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-navy [@media(hover:hover)]:hover:bg-navy [@media(hover:hover)]:hover:shadow-[0_14px_26px_#00244325] motion-reduce:transition-none"
            >
              <div className="mb-5 flex items-start justify-between">
                <span
                  className="grid size-12 place-items-center rounded-xl bg-ice transition-colors duration-200 [@media(hover:hover)]:group-hover:bg-orange"
                >
                  <Image
                    src={card.icon}
                    alt=""
                    width={28}
                    height={28}
                    aria-hidden="true"
                    className="[filter:brightness(0)_saturate(100%)_invert(46%)_sepia(98%)_saturate(3496%)_hue-rotate(2deg)_brightness(102%)_contrast(104%)] transition-[filter] duration-200 [@media(hover:hover)]:group-hover:[filter:brightness(0)_invert(1)]"
                  />
                </span>
                <span
                  className="text-xs font-bold tracking-[0.12em] text-[#7d8da3] transition-colors duration-200 [@media(hover:hover)]:group-hover:text-[#c7d1e1]"
                >
                  {card.num}
                </span>
              </div>
              <div className="mb-5 flex flex-col gap-3">
                <h3 className="text-[22px] font-bold text-navy transition-colors duration-200 [@media(hover:hover)]:group-hover:text-white">
                  {card.title}
                </h3>
                <p className="min-h-10.5 text-sm leading-[1.5] text-[#637188] transition-colors duration-200 [@media(hover:hover)]:group-hover:text-[#c7d1e1]">
                  {card.desc}
                </p>
              </div>
              <span
                className="inline-flex w-fit items-center gap-2.5 rounded-full bg-ice px-3 py-2 text-sm font-bold text-navy transition-colors duration-200 [@media(hover:hover)]:group-hover:bg-white/10 [@media(hover:hover)]:group-hover:text-white"
              >
                {card.cta} <b className="text-orange">→</b>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
