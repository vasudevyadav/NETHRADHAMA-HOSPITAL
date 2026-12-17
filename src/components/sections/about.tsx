import Image from "next/image";
import { CheckBadgeIcon, ClockIcon, PlusIcon, StarIcon, UserIcon } from "@heroicons/react/24/outline";
import { CountUp } from "@/components/shared/count-up";
import { InfoButton } from "@/components/shared/interaction-provider";

export function About() {
  return (
    <section className="mt-4 rounded-[40px] bg-white px-[clamp(24px,4.7vw,72px)] py-16 text-[#233981] [font-family:Arial,sans-serif] scroll-mt-6 max-narrow:rounded-[28px] max-narrow:py-6" id="about">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="text-[clamp(34px,3.9vw,56px)] font-semibold leading-[1.08] tracking-[-.045em]">Milestones<br />&amp; awards</h2>
        <p className="max-w-[420px] text-[15px] text-[#4a5a6b]">From one eye clinic in Jayanagar in 1994 to 8 hospitals and 10 vision centres across Karnataka.</p>
      </div>

      <div className="mt-12 max-narrow:mt-5 grid grid-cols-2 gap-6 max-tablet:grid-cols-1 max-narrow:grid-flow-col max-narrow:grid-cols-none max-narrow:auto-cols-[92%] max-narrow:snap-x max-narrow:snap-mandatory max-narrow:gap-3 max-narrow:overflow-x-auto max-narrow:overscroll-x-contain max-narrow:pb-3 max-narrow:[&>article]:snap-start">
        <article className="overflow-hidden rounded-[32px] bg-[#eef3fb]">
          <div className="relative aspect-[2.04] w-full">
            <Image src="/images/home/milestone-award.jpg" alt="Prof. Dr. Sri Ganesh receiving an award on stage" fill className="object-cover" sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div className="p-8 max-narrow:p-4">
            <span className="inline-block rounded-full bg-white px-3.5 py-1.5 text-[12px] font-medium">Our milestones</span>
            <h3 className="mt-5 text-[clamp(23px,2vw,30px)] font-medium leading-[1.15]">Three decades of eye care in Bangalore</h3>
            <p className="mt-5 max-narrow:mt-3 text-[14px] leading-[1.5] text-[#4a5a6b]">
              Nethradhama began as an eye clinic in Jayanagar in 1994. By 2008, we had opened our super speciality hospital, set up Shraddha Eye Bank for corneal transplants and became the first eye hospital in India to receive NABH accreditation. What followed took us from one city to 8 hospitals and 10 vision centres across Karnataka.
            </p>
            <div className="mt-6 flex flex-wrap gap-7 max-narrow:mt-4 max-narrow:grid max-narrow:grid-cols-2 max-narrow:gap-2">
              <div className="flex items-center gap-3 max-narrow:min-w-0 max-narrow:gap-1.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center max-narrow:size-6 max-narrow:[&_svg]:size-3.5 rounded-full bg-white text-[#1875ba]" aria-hidden="true"><ClockIcon className="size-5" /></span>
                <strong className="text-[clamp(28px,2.5vw,38px)] font-medium leading-none max-narrow:whitespace-nowrap max-narrow:text-[clamp(15px,4.4vw,21px)]">1994<small className="mt-1.5 block text-[12px] font-normal text-[#6b7a89] max-narrow:whitespace-normal max-narrow:text-[10px]">Journey began</small></strong>
              </div>
              <div className="flex items-center gap-3 max-narrow:min-w-0 max-narrow:gap-1.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center max-narrow:size-6 max-narrow:[&_svg]:size-3.5 rounded-full bg-white text-[#1875ba]" aria-hidden="true"><UserIcon className="size-5" /></span>
                <strong className="text-[clamp(28px,2.5vw,38px)] font-medium leading-none max-narrow:whitespace-nowrap max-narrow:text-[clamp(15px,4.4vw,21px)]"><CountUp value={31} suffix="+ years" /><small className="mt-1.5 block text-[12px] font-normal text-[#6b7a89] max-narrow:whitespace-normal max-narrow:text-[10px]">Eye-care experience</small></strong>
              </div>
            </div>
            <InfoButton
              className="mt-6 inline-flex items-center gap-3 max-narrow:min-w-0 max-narrow:gap-1.5 rounded-full bg-[#233981] py-1.5 pl-5 pr-1.5 text-[14px] font-medium text-white"
              title="Our journey"
              content={<p>From its beginnings in 1994, Nethradhama has expanded specialist services, technology and access to trusted eye care across Karnataka.</p>}
            >
              Explore journey
              <span className="grid size-8 place-items-center rounded-full bg-white text-[#233981]" aria-hidden="true"><PlusIcon className="size-4 stroke-2" /></span>
            </InfoButton>
          </div>
        </article>

        <article className="overflow-hidden rounded-[32px] bg-[#fdeee2]">
          <div className="relative aspect-[2.04] w-full">
            <Image src="/images/home/milestone-aioc.jpg" alt="Nethradhama team receiving a national award at a conference" fill className="object-cover" sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div className="p-8 max-narrow:p-4">
            <span className="inline-block rounded-full bg-[#ffddc1] px-3.5 py-1.5 text-[12px] font-medium">Awards &amp; recognition</span>
            <h3 className="mt-5 text-[clamp(23px,2vw,30px)] font-medium leading-[1.15]">60+ national &amp; international awards for hospital quality</h3>
            <p className="mt-5 max-narrow:mt-3 text-[14px] leading-[1.5] text-[#4a5a6b]">
              We have received 60+ national and international awards, most for hospital quality and patient services. They include AHPI&apos;s Patient Friendly Hospital award and International Best Practice ratings for improving our insurance-claim services.
            </p>
            <div className="mt-6 flex flex-wrap gap-7 max-narrow:mt-4 max-narrow:grid max-narrow:grid-cols-2 max-narrow:gap-2">
              <div className="flex items-center gap-3 max-narrow:min-w-0 max-narrow:gap-1.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center max-narrow:size-6 max-narrow:[&_svg]:size-3.5 rounded-full bg-white text-orange" aria-hidden="true"><CheckBadgeIcon className="size-5" /></span>
                <strong className="text-[clamp(28px,2.5vw,38px)] font-medium leading-none max-narrow:whitespace-nowrap max-narrow:text-[clamp(15px,4.4vw,21px)]"><CountUp value={60} suffix="+" /><small className="mt-1.5 block text-[12px] font-normal text-[#6b7a89] max-narrow:whitespace-normal max-narrow:text-[10px]">National &amp; global awards</small></strong>
              </div>
              <div className="flex items-center gap-3 max-narrow:min-w-0 max-narrow:gap-1.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center max-narrow:size-6 max-narrow:[&_svg]:size-3.5 rounded-full bg-white text-orange" aria-hidden="true"><StarIcon className="size-5" /></span>
                <strong className="text-[clamp(28px,2.5vw,38px)] font-medium leading-none max-narrow:whitespace-nowrap max-narrow:text-[clamp(15px,4.4vw,21px)]">1st<small className="mt-1.5 block text-[12px] font-normal text-[#6b7a89] max-narrow:whitespace-normal max-narrow:text-[10px]">NABH accredited eye hospital</small></strong>
              </div>
            </div>
            <InfoButton
              className="mt-6 inline-flex items-center gap-3 max-narrow:min-w-0 max-narrow:gap-1.5 rounded-full bg-orange py-1.5 pl-5 pr-1.5 text-[14px] font-medium text-white"
              title="Awards and recognition"
              content={<p>The hospital holds 60+ national and international awards and accreditations. Contact the team for current award and accreditation records.</p>}
            >
              Know more
              <span className="grid size-8 place-items-center rounded-full bg-white text-[#233981]" aria-hidden="true"><PlusIcon className="size-4 stroke-2" /></span>
            </InfoButton>
          </div>
        </article>
      </div>
    </section>
  );
}
