import Image from "next/image";
import { Eyebrow } from "@/components/shared/eyebrow";
import { CountUp } from "@/components/shared/count-up";

const stats: [number, string, string][] = [
  [31, "+", "Years of Eye Care Excellence"],
  [90, "+", "Expert Eye Doctors"],
  [10, "L+", "Happy Patients Treated"],
];

export function AboutIntro() {
  return (
    <section
      className="bg-navy px-[var(--page-gutter)] py-20 scroll-mt-6 max-narrow:py-12"
      id="about-intro"
    >
      <div className="grid w-full grid-cols-2 gap-16.25 max-tablet:grid-cols-1 max-tablet:gap-10">
        <div className="flex min-w-0 flex-col">
          <Eyebrow className="text-orange!">Our Story</Eyebrow>
          <h2 className="mb-5 text-[clamp(23px,3vw,40px)] leading-[1.15] text-white">
            Our Legacy &amp; <span className="text-orange">Founding Story</span>
          </h2>
          <p className="mb-6 text-base leading-[1.75] text-[#c4d2df]">
            The story of Nethradhama began with a singular vision - to make
            world-class eye care accessible to every patient. Since our
            founding, we have grown into one of India&apos;s most trusted eye
            care institutions, built on a strong foundation of knowledge,
            training and innovation.
          </p>
          <hr className="mb-6 border-t border-white/15" />
          <p className="text-base leading-[1.75] text-[#c4d2df]">
            For over three decades, Nethradhama has combined clinical
            excellence, advanced technology, and compassionate, patient-first
            eye care - continuing to set the benchmark for ophthalmic services
            across the region.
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
            Nethradhama is one of India&apos;s most trusted eye care hospitals,
            known for clinical leadership, advanced technology and
            patient-centred care. With a legacy backed by expert specialists,
            educators and innovators, we continue to make quality vision care
            accessible to all.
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
