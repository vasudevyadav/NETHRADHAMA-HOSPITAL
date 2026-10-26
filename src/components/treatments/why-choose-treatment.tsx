import Image from "next/image";
import Link from "next/link";
import { CountUp } from "@/components/shared/count-up";

const stats = [
  ["/images/about/icon-user-round.svg", 90, "+", "Expert Doctors"],
  ["/images/about/icon-smile.svg", 10, "L+", "Happy Patients"],
  ["/images/about/icon-calendar-clock.svg", 31, "+", "Years Experience"],
  ["/images/about/icon-award.svg", 10, "+", "Awards Won"],
] as const;

export function WhyChooseTreatment() {
  return (
    <section className="relative bg-cream pb-[68px] max-tablet:pb-12">
      <div className="relative z-1 flex h-[494px] items-stretch overflow-hidden bg-navy max-tablet:h-auto max-tablet:flex-col">
        <div className="relative flex w-[45%] shrink-0 items-center px-[var(--page-gutter)] py-16 max-tablet:w-full max-tablet:py-12">
          <div
            aria-hidden="true"
            className="absolute left-7 top-7 grid grid-rows-4 gap-1.5 opacity-25"
          >
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i} className="flex gap-1">
                {Array.from({ length: 6 }).map((_, j) => (
                  <span key={j} className="size-1 rounded-full bg-white" />
                ))}
              </span>
            ))}
          </div>
          <div className="mx-auto w-full max-w-115 max-tablet:mx-0">
            <h2 className="mb-4 text-[clamp(28px,3.4vw,46px)] leading-[1.1] text-white">
              Not Sure Which <span className="text-orange">Treatment</span> is
              Right For You?
            </h2>
            <p className="mb-7 text-[17px] leading-[1.55] text-[#d1f4f1]">
              Book an appointment and let our specialists guide you.
            </p>
            <Link
              href="/#appointment"
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-3.5 text-base font-bold text-navy transition-transform duration-200 [@media(hover:hover)]:hover:-translate-y-0.5 active:translate-y-px motion-reduce:transition-none"
            >
              Book Appointment <b>→</b>
            </Link>
          </div>
        </div>
        <div className="relative flex-1 max-tablet:h-[300px] max-tablet:flex-none max-narrow:h-[240px]">
          <Image
            src="/images/treatments/why-choose-doctor-patient.jpg"
            alt="Ophthalmologist examining a patient with a slit lamp"
            fill
            className="object-cover"
            sizes="(min-width: 900px) 55vw, 100vw"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-50 bg-gradient-to-r from-navy to-transparent max-tablet:inset-x-0 max-tablet:top-0 max-tablet:h-20 max-tablet:w-auto max-tablet:bg-gradient-to-b"
          />
        </div>
      </div>

      <div className="relative z-2 mx-auto -mt-[68px] grid w-[min(1072px,calc(100%-48px))] grid-cols-4 items-center gap-8 rounded-[20px] bg-orange px-12 py-9 shadow-[0_16px_36px_#00152b24] max-tablet:-mt-8 max-tablet:w-[calc(100%-32px)] max-tablet:grid-cols-2 max-tablet:gap-x-5 max-tablet:gap-y-6 max-tablet:px-6 max-tablet:py-7 max-narrow:rounded-2xl max-narrow:px-5">
        {stats.map(([icon, value, suffix, label]) => (
          <div key={label} className="flex min-w-0 items-center justify-center gap-4 max-narrow:justify-start max-narrow:gap-3">
            <Image
              src={icon}
              alt=""
              width={48}
              height={48}
              className="h-11 w-11 shrink-0 max-narrow:h-8 max-narrow:w-8"
            />
            <div className="min-w-0 text-white">
              <p className="text-[34px] leading-none font-extrabold max-narrow:text-[26px]">
                <CountUp value={value} suffix={suffix} />
              </p>
              <p className="mt-1.5 whitespace-nowrap text-[13px] leading-tight font-semibold max-narrow:text-[11px] max-narrow:whitespace-normal">
                {label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
