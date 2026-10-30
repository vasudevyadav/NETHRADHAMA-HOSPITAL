import { Eyebrow } from "@/components/shared/eyebrow";
import { InfoButton, ArticleButton, DetailDirectory } from "@/components/shared/interaction-provider";
import { arrowButtonClass } from "@/components/shared/arrow-button";
import { outlineButtonClass } from "@/components/shared/outline-button";

const articles: [string, string, string][] = [
  ["Prepare to speak with your eye specialist", "Eye Care", "/Article%20image.png"],
  ["Some eye problems are minor and don’t need urgent care", "Treatment", "/Article%20image%20%281%29.png"],
  ["What are the 7 parts of the eye?", "Prevention", "/Article%20image%20%282%29.png"],
];

export function Insights() {
  return (
    <section className="lg:py-18 py-10 px-[var(--page-gutter)] bg-white scroll-mt-6" id="insights">
      <div className="flex justify-between items-center gap-7.5 max-tablet:flex-wrap">
        <div className="min-w-0">
          <Eyebrow className="max-tablet:mb-5">Patient guides</Eyebrow>
        
            <h2 className="mb-2 text-[clamp(23px,3vw,38px)]">
          Latest Eye Health Resources
            <span className="text-orange"> to Keep You Informed. </span>
          </h2>

          <p className="text-[#555c62] text-base max-w-[720px]">Articles on eye symptoms, conditions, eye treatments and recovery, reviewed by Nethradhama ophthalmologists.</p>
        </div>
        <InfoButton
          className={`${arrowButtonClass(false)} shrink-0 whitespace-nowrap`}
          title="Latest insights"
          content={<DetailDirectory>{articles.map(([title]) => <article key={title} className="p-5 border border-[#dbe3ed] rounded-2xl"><h3 className="text-xl mb-2">{title}</h3><ArticleButton className={outlineButtonClass} title={title}>Open article preview →</ArticleButton></article>)}</DetailDirectory>}
        >View all articles →</InfoButton>
      </div>
      <div data-auto-slide className="mobile-card-scroll grid grid-cols-3 gap-10.5 mt-7 max-tablet:gap-4.5 max-narrow:grid-cols-1 min-[621px]:max-tablet:grid-cols-2" role="region" aria-label="Patient guides — swipe to explore" tabIndex={0}>
        {articles.map(([title, tag, image]) => (
          <article key={title} className="group rounded-2xl border border-[#e9e4e0] bg-white shadow-[0_12px_24px_#00244308] overflow-hidden transition-[transform,box-shadow,border-color,background-color,color] duration-300 [@media(hover:hover)]:hover:-translate-y-1.5 [@media(hover:hover)]:hover:border-[#062344] [@media(hover:hover)]:hover:bg-[#062344] [@media(hover:hover)]:hover:text-white [@media(hover:hover)]:hover:shadow-[0_18px_34px_#06234455] motion-reduce:transition-none">
            <div style={{ backgroundImage: `url(${image})` }} className="h-56.25 bg-center bg-cover transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-[1.04] motion-reduce:transition-none max-tablet:h-55" />
            <div className="p-5">
              <b className="inline-block px-3 py-1.5 rounded-[20px] text-white bg-orange text-[13px]">{tag}</b>
              <h3 className="text-[21px] leading-[1.25] my-4 min-h-13 max-tablet:text-lg max-tablet:min-h-0 max-narrow:text-[22px] max-narrow:min-h-0">{title}</h3>
              <small className="text-[#858d9c] text-[13px] transition-colors duration-300 [@media(hover:hover)]:group-hover:text-[#c8d8e6] max-tablet:text-[11px] max-narrow:text-[13px]">▣ &nbsp; June 7, 2022 &nbsp;&nbsp; ♙ &nbsp; Dr. Sri Ganesh</small>
              <p className="text-[#818a9a] text-sm leading-[1.5] my-4 transition-colors duration-300 [@media(hover:hover)]:group-hover:text-[#c8d8e6] max-narrow:text-[15px]">From the cornea to the optic nerve, understand the latest guidance from our specialist team...</p>
              <ArticleButton className={`${outlineButtonClass} [@media(hover:hover)]:group-hover:border-white [@media(hover:hover)]:group-hover:text-white`} title={title}>Read article &nbsp; →</ArticleButton>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
