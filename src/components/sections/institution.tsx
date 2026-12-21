import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { BookingLink, ContactLinks, InfoButton } from "@/components/shared/interaction-provider";

const buttonClass = "mt-auto inline-flex items-center gap-3 rounded-full bg-[#233981] py-1.5 pl-5 pr-1.5 text-[14px] text-white";
const buttonIcon = (
  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-[#233981]" aria-hidden="true"><ArrowUpRightIcon className="size-4 stroke-2" /></span>
);

const cards: { title: ReactNode; key: string; image: string; alt: string; items: string[]; action: ReactNode }[] = [
  {
    key: "hospital",
    title: <>Super Speciality<br />Eye Hospital</>,
    image: "/images/equipment/legion-phaco.png",
    alt: "Legion phacoemulsification machine",
    items: ["24/7 Emergency Care", "Cornea, retina, glaucoma, paediatrics", "SMILE, LASIK, ICL options", "Femto-assisted cataract surgery", "Cashless insurance supported"],
    action: <BookingLink className={buttonClass} treatment="I am not sure">Explore treatments{buttonIcon}</BookingLink>,
  },
  {
    key: "academy",
    title: <>Nethradhama<br />Academy</>,
    image: "/images/equipment/topcon-oct.png",
    alt: "Topcon OCT scanner",
    items: ["DNB Ophthalmology programme", "Fellowships since 1999", "100+ fellows trained", "Phaco, refractive, glaucoma fellowships", "School of Optometry (B.Sc.)", "24x7 surgical wet lab", "Nerds Eye View residency training"],
    action: <Link href="/education" className={buttonClass}>Explore academics{buttonIcon}</Link>,
  },
  {
    key: "eye-bank",
    title: <>Shraddha<br />Eye Bank</>,
    image: "/images/equipment/tomey-specular.png",
    alt: "Tomey specular microscope",
    items: ["3.5 lakh+ eyes pledged", "10,000+ eyes donated", "54,000+ visions restored", "Corneas for transplant surgery", "Simple online pledge form", "Free care for underprivileged"],
    action: (
      <InfoButton
        className={buttonClass}
        title="Pledge your eyes"
        content={<><p>Your pledge today, and your family&apos;s consent later, can give someone a corneal transplant.</p><ContactLinks /></>}
      >
        Pledge your eyes{buttonIcon}
      </InfoButton>
    ),
  },
];

export function Institution() {
  return (
    <section className="py-[clamp(28px,3.6vw,56px)] px-[clamp(12px,4.7vw,72px)] [font-family:Arial,sans-serif] scroll-mt-6 text-center max-narrow:py-6" id="institution">
      <h2 className="text-[clamp(32px,3.9vw,56px)] leading-[1.08] tracking-[-.04em]">
        <span className="text-[#d67437]">One Institution.</span>
        <br />
        <span className="text-navy">Multiple Ways We Care.</span>
      </h2>
      <div className="mt-9 grid grid-cols-3 gap-4 max-narrow:mt-5 text-left max-tablet:grid-cols-1 max-narrow:grid-flow-col max-narrow:grid-cols-none max-narrow:auto-cols-[90%] max-narrow:snap-x max-narrow:snap-mandatory max-narrow:overflow-x-auto max-narrow:overscroll-x-contain max-narrow:pb-2 max-narrow:[&>article]:snap-start">
        {cards.map((card) => (
          <article key={card.key} className="flex flex-col rounded-[32px] bg-white p-[clamp(22px,2.4vw,36px)]">
            <div className="grid grid-cols-[1fr_auto] items-start gap-3">
              <h3 className="text-[clamp(23px,2vw,32px)] leading-[1.12] text-[#233981]">{card.title}</h3>
              <div className="relative h-[clamp(110px,10vw,150px)] w-[clamp(90px,8vw,130px)] max-narrow:h-[100px] max-narrow:w-[84px]">
                <Image src={card.image} alt={card.alt} fill className="object-contain" sizes="130px" />
              </div>
            </div>
            <ul className="mt-5 mb-6 max-narrow:my-3 grid gap-2 list-none p-0 text-[15px] text-[#3c4b5a]">
              {card.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5"><span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-orange" />{item}</li>
              ))}
            </ul>
            <div className="mt-auto">{card.action}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
