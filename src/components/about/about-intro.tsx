import Image from "next/image";
import { Eyebrow } from "@/components/shared/eyebrow";
import { CountUp } from "@/components/shared/count-up";

const stats: [number, string, string][] = [
  [5, "L+", "Cataract Surgeries"],
  [1, "L+", "Refractive Surgeries"],
  [60, "+", "Awards"],
];

export function AboutIntro() {
  return (
    <section
      className="bg-navy px-[var(--page-gutter)] py-20 scroll-mt-6 max-narrow:py-12"
      id="about-intro"
    >
      <div className="grid w-full grid-cols-2 gap-16.25 max-tablet:grid-cols-1 max-tablet:gap-10">
        <div className="flex min-w-0 flex-col">
          <Eyebrow className="text-orange!">Since 1994</Eyebrow>
          <h2 className="mb-5 text-[clamp(23px,3vw,40px)] leading-[1.15] text-white">
            Our Legacy &amp; <span className="text-orange">Founding Story</span>
          </h2>
          <p className="mb-6 text-base leading-[1.75] text-[#c4d2df]">
            Nethradhama started as a single eye clinic in Jayanagar, Bangalore,
            built on one belief: every decision about eye care should start
            with the patient. That eye clinic became a super speciality eye
            hospital, where separate teams of eye specialists care for
            different parts of the eye.
          </p>
          <hr className="mb-6 border-t border-white/15" />
          <p className="text-base leading-[1.75] text-[#c4d2df]">
            Over 31+ years, we have grown from one eye clinic to 8 eye hospitals
            across Bangalore, Mysuru, Mangaluru and Davangere, and 10 vision
            centres in Karnataka. Along the way, we had our eye hospitals
            assessed against national and international quality standards, so
            you know independent experts have reviewed how safely and carefully
            we treat you.
          </p>
          <div className="mt-auto grid grid-cols-3 gap-px overflow-hidden rounded-[9px] bg-white/35 max-tablet:mt-10 max-narrow:grid-cols-1 max-narrow:gap-3 max-narrow:bg-transparent">
            {stats.map(([value, suffix, label]) => (
              <div
                key={label}
                className="flex min-w-0 flex-col gap-2.5 bg-orange px-5 py-6 max-narrow:rounded-[9px]"
              >
                <strong className="text-[44px] leading-none text-white">
                  <CountUp value={value} suffix={suffix} />
                </strong>
                <span className="text-[13px] font-bold leading-[1.3] text-white">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="min-w-0">
          <Eyebrow dash={false} className="text-orange! tracking-[.08em]!">
            Nethradhama Eye Hospital
          </Eyebrow>
          <p className="mb-6 text-base leading-[1.75] text-[#c4d2df]">
            Beyond patient care, Nethradhama trains the next generation of eye
            care professionals. Through the Nethradhama Education &amp;
            Research Foundation, we offer DNB training, fellowships, the
            Nethradhama School of Optometry and a Bachelor in Hospital
            Administration affiliated to RGUHS. Through Shraddha Eye Care
            Trust, we provide free eye care to patients who cannot afford it.
          </p>
          <div className="relative aspect-[610/379] w-full overflow-hidden rounded-[18px]">
            <Image
              className="object-cover object-center"
              src="/images/about/about-legacy.webp"
              alt="Ophthalmologist examining an anatomical eye model"
              fill
              sizes="(max-width: 900px) calc(100vw - 48px), 45vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
