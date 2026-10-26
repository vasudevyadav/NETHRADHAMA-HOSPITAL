import Image from "next/image";
import Link from "next/link";

const benefits = [
  "Advanced bladeless laser cataract surgery",
  "Experienced surgeons with 30+ years of expertise",
  "Personalized care from consultation to recovery",
];

export function CataractIntro() {
  return (
    <section className="bg-navy px-[var(--page-gutter)] py-20 max-narrow:py-12">
      <div className="mx-auto grid max-w-300 grid-cols-[1fr_1fr] gap-16 max-tablet:grid-cols-1">
        <div className="relative h-134 max-tablet:h-110 max-narrow:h-90">
          <Image
            src="/images/cataract/intro-patient.jpg"
            alt="Patient undergoing a vision test"
            fill
            className="rounded-[10px] object-cover"
            sizes="(min-width: 900px) 35vw, 90vw"
          />
          <div className="absolute left-[41%] top-[52%] h-73 w-83.5 overflow-hidden rounded-xl border-6 border-white shadow-[0_14px_30px_#00000040]">
            <Image
              src="/images/cataract/intro-consultation.jpg"
              alt="Ophthalmologist examining a young patient with a slit lamp"
              fill
              className="object-cover"
              sizes="330px"
            />
          </div>
          <div className="absolute left-[-13%] top-[2%] grid size-50 place-items-center rounded-full bg-white text-center shadow-[0_10px_30px_#0000001a] max-narrow:size-36">
            <Image
              src="/images/cataract/icon-badge-outline.svg"
              alt=""
              width={181}
              height={181}
              aria-hidden="true"
              className="pointer-events-none absolute left-[9px] top-[9px] h-[182px] w-[182px] max-narrow:hidden"
            />
            <div>
              <p className="text-[64px] font-bold leading-none text-orange max-narrow:text-4xl">31+</p>
              <p className="mt-1 text-xl text-[#292b36] max-narrow:text-sm">
                Years of
                <br />
                practicing
              </p>
            </div>
          </div>
        </div>
        <div>
          <h2 className="mb-5 text-[clamp(28px,3.2vw,42px)] leading-[1.15]">
            <span className="text-orange">Cataract Treatment </span>
            <span className="text-white">at Nethradhama</span>
          </h2>
          <p className="mb-6 text-[18px] leading-[1.5] text-white/90">
            Getting a cataract diagnosis from your ophthalmologist may sound
            scary. However, it is a rather common eye ailment. In a study
            done in 2023 by the World Health Organization, it is stated that
            the leading causes of vision impairment and blindness at a
            global level are refractive errors and cataracts. The report
            also states that 17% of people with vision impairment due to
            cataracts have received access to an appropriate intervention.
          </p>
          <ul className="mb-7 flex flex-col gap-3">
            {benefits.map((item) => (
              <li key={item} className="flex items-center gap-4.5 text-[17px] text-white">
                <Image src="/images/cataract/icon-circle-check.svg" alt="" width={18} height={18} aria-hidden="true" className="shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-8">
            <div className="flex flex-col gap-3">
              <Link href="/#appointment" className="flex flex-col gap-1 text-[16px]">
                <span className="text-white/90">Have any question?</span>
                <span className="text-[18px] font-bold text-orange">Book an Appointment</span>
              </Link>
              <div className="flex items-center gap-4">
                <Image
                  src="/images/cataract/dr-sri-ganesh.jpg"
                  alt="Prof. Dr. Sri Ganesh"
                  width={89}
                  height={89}
                  className="size-22 shrink-0 rounded-full border-4 border-white object-cover"
                />
                <div>
                  <p className="mb-1 text-[17px] font-bold text-white">
                    PROF. DR. SRI GANESH
                  </p>
                  <p className="text-[11px] leading-[1.45] text-white/80">
                    MBBS, MS, DNB, DSC(Hon), FRCS(Glasg), FWCRS
                    <br />
                    Chairman &amp; Managing Director
                  </p>
                </div>
              </div>
            </div>
            <div className="flex w-64 flex-col items-center gap-2 rounded-[20px] bg-white px-6 py-6 text-center">
              <Image src="/images/about/icon-eye-vision.svg" alt="" width={34} height={34} aria-hidden="true" />
              <p className="text-[48px] font-bold leading-none text-[#272833]">2,50,000+</p>
              <p className="text-2xl text-[#767780]">Patients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
