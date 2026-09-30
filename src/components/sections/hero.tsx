import { ArrowButton } from "@/components/shared/arrow-button";

export function Hero() {
  return (
    <section
      className="relative lg:min-h-[670px] min-h-[500px] w-full bg-[url('/Eye-care-hero.png')] bg-cover bg-center bg-no-repeat p-0 max-narrow:min-h-[620px] max-narrow:bg-[position:68%_center]"
      aria-labelledby="hero-title"
    >
      <div className="relative z-1 flex lg:min-h-[670px] min-h-[500px] w-[52%] flex-col justify-center px-[var(--page-gutter)] py-16 [text-shadow:0_1px_10px_#fff,0_1px_4px_#fff] max-tablet:w-[65%] max-narrow:min-h-[620px] max-narrow:w-full max-narrow:justify-end max-narrow:bg-[#eef5fadd] max-narrow:pb-20">
        <p className="mb-5 text-base font-bold uppercase tracking-[.12em] text-orange">
          Trusted for 31+ Years ·
        </p>
        <h1
          id="hero-title"
          className="mb-7 text-[clamp(40px,4vw,45px)] leading-[1.14] text-[#112d56]"
        >
          Super Speciality Eye <em>Hospital in Bangalore </em> And Across
          Karnataka
        </h1>
        <p className="mb-2 text-[18px] font-bold text-navy">
          Your Vision, Restored. Your Fears, Answered.
        </p>
        <p className="max-w-[680px] text-[14.8px] font-medium text-[#294563]">
          Same-Day Consultation | Cashless Approval Under 2 Hours Since 1994.
        </p>
        <p className="max-w-[680px] text-[15px] font-medium text-[#294563]">
          {" "}
          8 Hospitals in Karnataka. 10 Vision Centers.
        </p>
        <p className="max-w-[680px] text-[15px]  font-medium text-[#294563]">
          {" "}
          8 60+ National &amp; International Awards.
        </p>

        <ArrowButton light href="#appointment" className="mt-7 w-fit">
          Book An Appointment
        </ArrowButton>
      </div>
    </section>
  );
}
