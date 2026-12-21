import Image from "next/image";
import { ArrowUpRightIcon, HeartIcon } from "@heroicons/react/24/outline";
import { ArticleButton, InfoButton, ContactLinks } from "@/components/shared/interaction-provider";

const articles: { tag: string; title: string; image: string }[] = [
  { tag: "Children's eyes", title: "When should your child have their first eye test?", image: "/images/home/learn-classroom.jpg" },
  { tag: "Cataract", title: "Cloudy or dim vision? What cataract can feel like", image: "/images/home/learn-tv.jpg" },
  { tag: "Everyday care", title: "Screen time and tired eyes: simple habits that help", image: "/images/home/learn-laptop.jpg" },
];

export function Insights() {
  return (
    <section className="mx-auto max-w-[1248px] py-[clamp(26px,3.4vw,52px)] font-[system-ui,sans-serif] text-[#243675] scroll-mt-6 max-tablet:px-4" id="insights">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="text-[clamp(28px,3.3vw,48px)] font-normal! leading-[1.08] tracking-[-.035em]">Eye Health<br />Resources</h2>
        <InfoButton
          className="inline-flex items-center gap-3 rounded-full border border-[#243675] py-1.5 pl-5 pr-1.5 text-[13px] font-normal"
          title="All articles"
          content={<><p>More patient guides on eye symptoms, conditions and recovery are being added.</p><ContactLinks /></>}
        >
          All articles
          <span className="grid size-8 place-items-center rounded-full bg-orange text-white"><ArrowUpRightIcon aria-hidden="true" className="size-4 stroke-2" /></span>
        </InfoButton>
      </div>
      <div className="mt-9 grid grid-cols-3 gap-4 max-tablet:mt-8 max-tablet:grid-cols-2 max-narrow:grid-flow-col max-narrow:grid-cols-none max-narrow:auto-cols-[93%] max-narrow:snap-x max-narrow:snap-mandatory max-narrow:gap-3 max-narrow:overflow-x-auto max-narrow:overscroll-x-contain max-narrow:pb-3 max-narrow:[&>article]:snap-start">
        {articles.map((article) => (
          <article key={article.title} className="flex flex-col rounded-[28px] bg-white p-2.5">
            <div className="relative aspect-[1.48] w-full overflow-hidden rounded-[22px]">
              <Image src={article.image} alt="" fill className="object-cover" sizes="(max-width: 900px) 100vw, 33vw" />
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3.5 py-2 text-[12px] font-medium leading-4">{article.tag}</span>
            </div>
            <div className="flex flex-1 items-center justify-between gap-3 px-3.5 pt-4 pb-4.5">
              <h3 className="text-[clamp(16px,1.2vw,18px)] font-normal! leading-[1.3] tracking-[-.02em]">{article.title}</h3>
              <ArticleButton title={article.title} className="grid size-10 shrink-0 place-items-center rounded-full bg-[#edf1f6] text-navy"><ArrowUpRightIcon aria-hidden="true" className="size-4 stroke-2" /></ArticleButton>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-9 flex flex-wrap items-center justify-between gap-5 rounded-[28px] bg-[#ffe2cc] px-7 py-5 max-tablet:mt-8 max-narrow:px-5">
        <div className="flex items-center gap-[18px]">
          <span className="grid size-13 shrink-0 place-items-center rounded-full bg-white text-orange" aria-hidden="true"><HeartIcon className="size-5" /></span>
          <div>
            <b className="block text-[clamp(17px,1.5vw,22px)] font-normal leading-tight tracking-[-.02em]">Donate Your Eyes With Shraddha Eye Bank.</b>
            <p className="mt-1.5 text-[14px] leading-snug text-[#505c73]">Your pledge today, and your family&apos;s consent later, can give someone a corneal transplant.</p>
          </div>
        </div>
        <InfoButton
          className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap rounded-full bg-orange py-1.5 pl-5 pr-1.5 text-[13px] font-normal text-white"
          title="Pledge your eyes"
          content={<><p>Your pledge today, and your family&apos;s consent later, can give someone a corneal transplant.</p><ContactLinks /></>}
        >
          Pledge your eyes
          <span className="grid size-8 place-items-center rounded-full bg-white text-[#243675]"><ArrowUpRightIcon aria-hidden="true" className="size-4 stroke-2" /></span>
        </InfoButton>
      </div>
    </section>
  );
}
