import { ArrowButton } from "@/components/shared/arrow-button";
import { Eyebrow } from "@/components/shared/eyebrow";

export function Hero() {
  return (
    <section className="grid grid-cols-[49%_51%] min-h-[670px] p-0 relative bg-[#dfeaf3] max-tablet:min-h-[620px] max-narrow:flex max-narrow:flex-col">
      <div className="self-center relative z-2 pt-[74px] px-2.5 pb-[130px] pl-[var(--page-gutter)] -mr-[35px] max-tablet:pt-[70px] max-tablet:pb-[120px] max-narrow:m-0 max-narrow:px-5 max-narrow:pt-12 max-narrow:pb-9">
        <Eyebrow className="!text-[10px] !mb-10 max-narrow:!mb-6">Specialist-led eye care in Karnataka</Eyebrow>
        <h1 className="text-[clamp(38px,3.4vw,50px)] leading-[1.23] text-[#112d56] mb-9.5 max-tablet:text-[38px] max-narrow:text-[clamp(34px,9vw,42px)] max-narrow:mb-6">Advanced <em>Eye Care,</em><br />Built Around Your Life.</h1>
        <p className="text-[17px] leading-[1.75] text-[#637a8d] max-w-[550px] max-narrow:text-[15px]">From routine eye exams to cataract, retina, glaucoma and vision correction, find the right specialist and hospital without the uncertainty.</p>
        <ArrowButton light href="#locations" className="mt-11 max-narrow:mt-5">Find a nearby hospital</ArrowButton>
      </div>
      <div
        role="img"
        aria-label="Eye specialist explaining an examination to a patient and her family"
        className="bg-[linear-gradient(90deg,#dfeaf3,transparent_22%),url('/Eye-care-hero.png')] bg-no-repeat bg-[position:right_center] bg-[size:auto_100%] max-narrow:bg-[linear-gradient(180deg,#dfeaf3,transparent_20%),url('/Eye-care-hero.png')] max-narrow:min-h-[max(330px,85vw)]"
      />
    </section>
  );
}
