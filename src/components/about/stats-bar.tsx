import Image from "next/image";
import { CountUp } from "@/components/shared/count-up";

const stats: [string, number, string, string][] = [
  ["/images/about/icon-user-round.svg", 90, "+", "Expert Doctors"],
  ["/images/about/icon-smile.svg", 10, "L+", "Happy Patients"],
  ["/images/about/icon-calendar-clock.svg", 31, "+", "Years Experience"],
  ["/images/about/icon-award.svg", 10, "+", "Awards Won"],
];

export function StatsBar() {
  return (
    <div id="about-stats" className="relative z-2 scroll-mt-6 px-[var(--page-gutter)]">
      <div className="mx-auto -mt-8 -mb-8 grid w-[min(1050px,calc(100%-24px))] grid-cols-4 items-center gap-x-8 gap-y-5 rounded-[20px] bg-orange px-10.5 py-7 shadow-[0_12px_30px_#00152b2e] max-tablet:grid-cols-2 max-narrow:-mt-5 max-narrow:-mb-5 max-narrow:w-full max-narrow:gap-x-4 max-narrow:gap-y-5 max-narrow:rounded-2xl max-narrow:px-5 max-narrow:py-5">
        {stats.map(([icon, value, suffix, label]) => (
          <div key={label} className="flex min-w-0 items-center gap-4 max-narrow:gap-3">
            <Image src={icon} alt="" width={40} height={40} className="h-9 w-9 shrink-0 max-narrow:h-7 max-narrow:w-7" />
            <div className="text-white">
              <p className="text-[32px] leading-none font-extrabold max-narrow:text-[25px]">
                <CountUp value={value} suffix={suffix} />
              </p>
              <p className="mt-1.5 text-[13px] leading-tight font-semibold max-narrow:text-[11px]">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
