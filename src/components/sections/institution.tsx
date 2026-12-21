import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { BookingLink } from "@/components/shared/interaction-provider";

export function Institution() {
  return (
    <section className="py-[clamp(28px,3.6vw,56px)] px-[clamp(12px,4.7vw,72px)] [font-family:Arial,sans-serif] scroll-mt-6 text-center max-narrow:py-6" id="institution">
      <h2 className="text-[clamp(32px,3.9vw,56px)] leading-[1.08] tracking-[-.04em]">
        <span className="text-[#d67437]">One Institution.</span>
        <br />
        <span className="text-navy">Multiple Ways We Care.</span>
      </h2>
      <div className="mt-9 grid grid-cols-2 gap-4 max-narrow:mt-5 text-left max-tablet:grid-cols-1 max-narrow:grid-flow-col max-narrow:grid-cols-none max-narrow:auto-cols-[90%] max-narrow:snap-x max-narrow:snap-mandatory max-narrow:overflow-x-auto max-narrow:overscroll-x-contain max-narrow:pb-2 max-narrow:[&>article]:snap-start">
        <article className="grid grid-cols-[1.2fr_1fr] items-center gap-x-4 gap-y-5 rounded-[32px] bg-white p-[clamp(22px,2.4vw,36px)] max-narrow:grid-cols-1">
          <div className="flex h-full min-w-0 flex-col items-start">
            <h3 className="text-[clamp(25px,2.1vw,32px)] leading-[1.12] text-[#233981]">Super Speciality<br />Eye Hospital</h3>
            <ul className="mt-5 mb-6 max-narrow:my-3 grid gap-2 list-none p-0 text-[15px] text-[#3c4b5a]">
              {["24/7 Emergency Care", "Cornea, retina, glaucoma, paediatrics", "SMILE, LASIK, ICL options", "Femto-assisted cataract surgery", "Cashless insurance supported"].map((item) => (
                <li key={item} className="flex items-center gap-2.5"><span className="size-1.5 shrink-0 rounded-full bg-orange" />{item}</li>
              ))}
            </ul>
            <BookingLink className="mt-auto inline-flex items-center gap-3 rounded-full bg-[#233981] py-1.5 pl-5 pr-1.5 text-[14px] text-white" treatment="I am not sure">
              Explore treatments
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-[#233981]" aria-hidden="true"><ArrowUpRightIcon className="size-4 stroke-2" /></span>
            </BookingLink>
          </div>
          <div className="relative h-[clamp(230px,22vw,330px)] max-narrow:h-[150px]">
            <Image src="/images/equipment/legion-phaco.png" alt="Legion phacoemulsification machine" fill className="object-contain" sizes="(max-width: 619px) 80vw, (max-width: 899px) 40vw, 20vw" />
          </div>
        </article>
        <article className="grid grid-cols-[1.2fr_1fr] items-center gap-x-4 gap-y-5 rounded-[32px] bg-white p-[clamp(22px,2.4vw,36px)] max-narrow:grid-cols-1">
          <div className="flex h-full min-w-0 flex-col items-start">
            <h3 className="text-[clamp(25px,2.1vw,32px)] leading-[1.12] text-[#233981]">Nethradhama Academy &amp;<br />Shraddha Eye Bank</h3>
            <ul className="mt-5 mb-6 max-narrow:my-3 grid gap-2 list-none p-0 text-[15px] text-[#3c4b5a]">
              {["DNB Ophthalmology programme", "Fellowships since 1999 · 100+ fellows trained", "School of Optometry (B.Sc.)", "3.5 lakh+ eyes pledged", "54,000+ visions restored"].map((item) => (
                <li key={item} className="flex items-center gap-2.5"><span className="size-1.5 shrink-0 rounded-full bg-orange" />{item}</li>
              ))}
            </ul>
            <Link href="/education" className="mt-auto inline-flex items-center gap-3 rounded-full bg-[#233981] py-1.5 pl-5 pr-1.5 text-[14px] text-white">
              Explore academics
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-[#233981]" aria-hidden="true"><ArrowUpRightIcon className="size-4 stroke-2" /></span>
            </Link>
          </div>
          <div className="relative h-[clamp(230px,22vw,330px)] max-narrow:h-[150px]">
            <Image src="/images/equipment/tomey-specular.png" alt="Tomey specular microscope" fill className="object-contain" sizes="(max-width: 619px) 80vw, (max-width: 899px) 40vw, 20vw" />
          </div>
        </article>
      </div>
    </section>
  );
}
