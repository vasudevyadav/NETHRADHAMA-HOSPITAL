import Image from "next/image";
import { Eyebrow } from "@/components/shared/eyebrow";
import {
  BookingLink,
  DetailDirectory,
  DetailArticle,
  InfoButton,
} from "@/components/shared/interaction-provider";
import { arrowButtonClass } from "@/components/shared/arrow-button";
import { outlineButtonClass } from "@/components/shared/outline-button";

const treatments: [string, string, string, string][] = [
  [
    "01",
    "Cataract Surgery",
    "Micro-incision and laser-assisted surgery, with premium IOL options.",
    "cataract",
  ],
  [
    "02",
    "LASIK & SMILE Pro",
    "Bladeless options, including SMILE Pro on the ZEISS VISUMAX 800.",
    "lasik",
  ],
  [
    "03",
    "Retina & Diabetic Eye Care",
    "Regular eye checkups, so damage is caught while it is still treatable.",
    "retina",
  ],
  [
    "04",
    "Glaucoma",
    "Early detection and management, to protect vision for the long term.",
    "retina",
  ],
  [
    "05",
    "Cornea Clinic",
    "Transplants and treatment, backed by our own eye bank.",
    "cornea",
  ],
  [
    "06",
    "Uvea Clinic",
    "Diagnosis and treatment for inflammation deep inside the eye.",
    "cornea",
  ],
  [
    "07",
    "Paediatric & Squint",
    "Vision screening and correction, by a team that treats children specifically.",
    "paediatric",
  ],
  [
    "08",
    "Computer Vision Syndrome Clinic",
    "Relief for eyes strained by screens, not just age.",
    "lasik",
  ],
];

export function Treatments() {
  return (
    <section
      className="lg:py-18 py-10 max-narrow:pb-4 px-[var(--page-gutter)] scroll-mt-6"
      id="treatments"
    >
      <div className="flex justify-between items-center lg:gap-7.5 gap-4 max-tablet:flex-wrap">
        <div className="min-w-0">
          <Eyebrow className="max-tablet:mb-5">Specialist services</Eyebrow>
          <h2 className="mb-2 text-[clamp(23px,3vw,38px)]">
            Eye Treatments{" "}
            <span className="text-orange"> For Adults &amp; Children </span>
          </h2>
        </div>
        <InfoButton
          className={`${arrowButtonClass(false)} shrink-0 whitespace-nowrap`}
          title="Explore our treatments"
          content={
            <DetailDirectory>
              {treatments.map(([, title, description]) => (
                <DetailArticle title={title} key={title}>
                  <p>{description}</p>
                  <BookingLink className={outlineButtonClass} treatment={title}>
                    Enquire about {title}
                  </BookingLink>
                </DetailArticle>
              ))}
            </DetailDirectory>
          }
        >
          View all treatments <b>→</b>
        </InfoButton>
      </div>
      <div
        className="grid grid-cols-3 gap-4.5 mt-11.5 max-tablet:grid-cols-2 max-narrow:mt-7 max-narrow:grid-flow-col max-narrow:grid-cols-none max-narrow:auto-cols-[100%] max-narrow:items-start max-narrow:overflow-x-auto max-narrow:overscroll-x-contain max-narrow:snap-x max-narrow:snap-mandatory max-narrow:pb-1 max-narrow:pr-0 max-narrow:[scrollbar-width:none] max-narrow:[&::-webkit-scrollbar]:hidden"
        role="region"
        aria-label="Specialist services. Swipe horizontally to view more treatments."
      >
        {treatments.map(([num, title, desc, icon], index) => (
          <BookingLink
            className="group block relative p-5.75 border border-[#dbe3ed] rounded-[18px] bg-white shadow-[0_8px_20px_#082c4705] transition-[transform,background-color,color,border-color] duration-200 focus-visible:bg-navy focus-visible:text-white focus-visible:border-navy [@media(hover:hover)]:hover:bg-navy [@media(hover:hover)]:hover:text-white [@media(hover:hover)]:hover:border-navy [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:shadow-[0_14px_26px_#00244325] motion-reduce:transition-none max-narrow:snap-start max-narrow:snap-always"
            treatment={title}
            key={title}
          >
            <span className="float-right text-[#8797aa] text-[13px] tracking-[0.1em] font-bold group-focus-visible:text-[#b6c9da] [@media(hover:hover)]:group-hover:text-[#b6c9da]">
              {num}
            </span>
            <Image
              className="block w-12 h-12 rounded-[13px] [@media(hover:hover)]:group-hover:-translate-y-0.75 transition-transform duration-250 motion-reduce:transition-none"
              src={`/images/${icon}.webp`}
              alt=""
              width={48}
              height={48}
            />
            <h3 className="text-[23px] mt-5 mb-3">{title}</h3>
            <p className="text-[#7a899e] text-sm leading-[1.5] mb-5 min-h-10.5 group-focus-visible:text-[#b6c9da] [@media(hover:hover)]:group-hover:text-[#b6c9da] max-narrow:min-h-0 transition-colors duration-250 motion-reduce:transition-none">
              {desc}
            </p>
            <b className="inline-block bg-ice text-ink rounded-3xl px-3 py-2.25 text-sm group-focus-visible:bg-[#193b59] group-focus-visible:text-white [@media(hover:hover)]:group-hover:bg-[#193b59] [@media(hover:hover)]:group-hover:text-white transition-colors duration-250 motion-reduce:transition-none">
              {index === 0
                ? "Explore cataract surgery"
                : index === 1
                  ? "Explore vision correction"
                  : index === 6
                    ? "Explore paediatric care"
                    : `Explore ${title.toLowerCase()}`}{" "}
              &nbsp; →
            </b>
          </BookingLink>
        ))}
      </div>
    </section>
  );
}
