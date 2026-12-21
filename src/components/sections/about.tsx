import Image from "next/image";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { BuildingOffice2Icon, CheckBadgeIcon, ClockIcon, PlusIcon, ShieldCheckIcon, StarIcon, TrophyIcon } from "@heroicons/react/24/outline";
import { CountUp } from "@/components/shared/count-up";
import { InfoButton } from "@/components/shared/interaction-provider";

type Stat = { icon: ComponentType<SVGProps<SVGSVGElement>>; value: ReactNode; label: string };
type Card = {
  tag: string;
  title: string;
  copy: string;
  image: string;
  position?: string;
  alt: string;
  stats: [Stat, Stat];
  button: string;
  more: ReactNode;
  theme: { card: string; tag: string; icon: string; button: string };
};

const cards: Card[] = [
  {
    tag: "Our Milestones",
    title: "From 1 Clinic to 8 Hospitals",
    copy: "Since 1994, we have built every part of eye care ourselves: a super speciality hospital, an eye bank for corneal transplants, and training for the next generation of eye surgeons.",
    image: "/images/home/jayanagar-hospital.jpg",
    position: "center 55%",
    alt: "Nethradhama Super Speciality Eye Hospital, Jayanagar",
    stats: [
      { icon: ClockIcon, value: "1994", label: "Founded in Jayanagar" },
      { icon: BuildingOffice2Icon, value: "2003", label: "Super Speciality Hospital Opens" },
    ],
    button: "Explore journey",
    more: <p>Founded in Jayanagar in 1994, our super speciality hospital opened in 2003. Today we have 8 hospitals and 10 vision centres across Karnataka.</p>,
    theme: { card: "bg-[#eef3fb]", tag: "bg-white", icon: "text-[#1875ba]", button: "bg-[#233981]" },
  },
  {
    tag: "Accreditation",
    title: "NABH & ISO Accredited",
    copy: "Our clinical & patient-safety processes are assessed against national standards. Our centre is also accredited under NABH standards written specifically for eye hospitals.",
    image: "/images/home/milestone-aioc.jpg",
    alt: "Nethradhama team receiving a national award at a conference",
    stats: [
      { icon: ShieldCheckIcon, value: "2008", label: "1st Eye Hospital to Receive NABH Accreditation" },
      { icon: CheckBadgeIcon, value: "ISO", label: "9001:2015 Certified Quality Management" },
    ],
    button: "Know more",
    more: <><p>2008: Nethradhama became the 1st eye hospital in India to receive NABH accreditation.</p><p>ISO 9001:2015: Certified Quality Management.</p></>,
    theme: { card: "bg-[#e9f4f6]", tag: "bg-white", icon: "text-[#1875ba]", button: "bg-[#233981]" },
  },
  {
    tag: "Awards",
    title: "Recognised for Hospital Quality",
    copy: "Our awards recognise how patients are looked after, from a patient-friendly hospital experience to improving the way insurance claims are handled.",
    image: "/images/home/milestone-award.jpg",
    alt: "Prof. Dr. Sri Ganesh receiving an award on stage",
    stats: [
      { icon: TrophyIcon, value: <CountUp value={60} suffix="+" />, label: "National & International Awards" },
      { icon: StarIcon, value: "5-Star", label: "International Best Practice Rating 2003" },
    ],
    button: "Know more",
    more: <><p>60+ National &amp; International Awards.</p><p>5-Star International Best Practice Rating, 2003.</p></>,
    theme: { card: "bg-[#fdeee2]", tag: "bg-[#ffddc1]", icon: "text-orange", button: "bg-orange" },
  },
];

export function About() {
  return (
    <section className="mt-4 rounded-[40px] bg-white px-[clamp(24px,4.7vw,72px)] py-16 text-[#233981] [font-family:Arial,sans-serif] scroll-mt-6 max-narrow:rounded-[28px] max-narrow:py-6" id="about">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="text-[clamp(34px,3.9vw,56px)] font-semibold leading-[1.08] tracking-[-.045em]">Awards, Recognitions<br />&amp; Milestones</h2>
        <p className="max-w-[420px] text-[15px] text-[#4a5a6b]">Independent accreditation and national recognition, built over three decades of eye care in Karnataka.</p>
      </div>

      <div className="mt-12 max-narrow:mt-5 grid grid-cols-3 gap-6 max-wide:gap-4 max-tablet:grid-cols-1 max-narrow:grid-flow-col max-narrow:grid-cols-none max-narrow:auto-cols-[92%] max-narrow:snap-x max-narrow:snap-mandatory max-narrow:gap-3 max-narrow:overflow-x-auto max-narrow:overscroll-x-contain max-narrow:pb-3 max-narrow:[&>article]:snap-start">
        {cards.map((card) => (
          <article key={card.tag} className={`flex flex-col overflow-hidden rounded-[32px] ${card.theme.card}`}>
            <div className="relative aspect-[2.04] w-full">
              <Image src={card.image} alt={card.alt} fill className="object-cover" style={{ objectPosition: card.position }} sizes="(max-width: 900px) 100vw, 33vw" />
            </div>
            <div className="flex flex-1 flex-col items-start p-[clamp(20px,2.2vw,32px)] max-narrow:p-4">
              <span className={`inline-block rounded-full px-3.5 py-1.5 text-[12px] font-medium ${card.theme.tag}`}>{card.tag}</span>
              <h3 className="mt-5 text-[clamp(23px,2vw,30px)] font-medium leading-[1.15]">{card.title}</h3>
              <p className="mt-5 max-narrow:mt-3 text-[14px] leading-[1.5] text-[#4a5a6b]">{card.copy}</p>
              <div className="mt-6 mb-6 grid w-full grid-cols-2 gap-4 max-narrow:my-4 max-narrow:gap-2">
                {card.stats.map(({ icon: Icon, value, label }) => (
                  <div key={label} className="flex min-w-0 items-start gap-3 max-narrow:gap-1.5">
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white max-wide:size-8 max-wide:[&_svg]:size-4 max-narrow:size-6 max-narrow:[&_svg]:size-3.5 ${card.theme.icon}`} aria-hidden="true"><Icon className="size-5" /></span>
                    <strong className="min-w-0 text-[clamp(24px,2.2vw,34px)] font-medium leading-none max-narrow:text-[clamp(17px,4.6vw,22px)]">
                      {value}
                      <small className="mt-1.5 block text-[12px] font-normal leading-[1.3] text-[#6b7a89] max-narrow:text-[10px]">{label}</small>
                    </strong>
                  </div>
                ))}
              </div>
              <InfoButton
                className={`mt-auto inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-[14px] font-medium text-white max-narrow:gap-1.5 ${card.theme.button}`}
                title={card.title}
                content={card.more}
              >
                {card.button}
                <span className="grid size-8 place-items-center rounded-full bg-white text-[#233981]" aria-hidden="true"><PlusIcon className="size-4 stroke-2" /></span>
              </InfoButton>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
