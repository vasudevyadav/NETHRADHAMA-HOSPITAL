import Image from "next/image";
import Link from "next/link";

export function WhyChooseTreatment() {
  return (
    <section className="relative overflow-hidden bg-navy">
      <div className="relative z-1 flex min-h-129 items-stretch max-tablet:flex-col max-tablet:min-h-0">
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
          <div className="max-w-115">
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
        <div className="relative flex-1 max-tablet:h-80">
          <Image
            src="/images/treatments/why-choose-doctor-patient.jpg"
            alt="Ophthalmologist examining a patient with a slit lamp"
            fill
            className="object-cover"
            sizes="(min-width: 900px) 55vw, 100vw"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-50 bg-gradient-to-r from-navy to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
