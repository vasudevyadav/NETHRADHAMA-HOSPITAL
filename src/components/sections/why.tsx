import Image from "next/image";
import { Eyebrow } from "@/components/shared/eyebrow";
import { InfoButton, ContactButton } from "@/components/shared/interaction-provider";
import { arrowButtonClass } from "@/components/shared/arrow-button";
import { outlineButtonClass } from "@/components/shared/outline-button";
import { CountUp } from "@/components/shared/count-up";

const stats: [string, string, React.ReactNode][] = [
  ["/images/stat-experience.webp", "Years Providing high quality eyecare services", <CountUp key="a" value={30} suffix="+" />],
  ["/images/stat-award.webp", "First NABH Accredited Eye Hospital in India", "NABH"],
  ["/images/stat-shield.webp", "National & Global Installations of several cutting edge technologies through the years", <CountUp key="b" value={1} suffix="st" />],
  ["/images/stat-location.webp", "National and International Awards", <CountUp key="c" value={60} suffix="+" />],
];

export function Why() {
  return (
    <section className="grid grid-cols-[1.25fr_1fr] gap-18.75 py-20 px-[var(--page-gutter)] bg-navy text-white scroll-mt-6 max-wide:gap-8.75 max-tablet:grid-cols-1">
      <div className="min-w-0">
        <Eyebrow>Why Nethradhama</Eyebrow>
        <h2 className="text-[clamp(30px,2.5vw,36px)]">Built on specialist expertise, quality systems and compassionate care.</h2>
        <p className="text-[#d5e0e9] text-base leading-[1.75]">Nethradhama&apos;s public record highlights a history of clinical education, quality improvement and investment in advanced eye-care technology.</p>
        <InfoButton className={`${arrowButtonClass(false)} mt-9`} title="Our story and quality journey" content={<><p>Nethradhama has served patients since 1994, with a focus on clinical education, quality improvement and advanced eye-care technology.</p><p>Contact the hospital for current accreditation details and its quality journey.</p><ContactButton className={outlineButtonClass}>Contact the team →</ContactButton></>}>▣ &nbsp; Our story and quality journey →</InfoButton>
        <small className="block text-[#7894ab] text-[11px] mt-5.5">*Accreditation and count claims must be revalidated by Nethradhama before production launch.</small>
      </div>
      <div className="grid grid-cols-2 bg-ice text-[#294765] rounded-3xl overflow-hidden">
        {stats.map(([icon, label, value]) => (
          <article key={label} className="border border-[#dce4ed] p-6.5 [@media(hover:hover)]:hover:bg-[#e6edf5] transition-colors duration-200 motion-reduce:transition-none max-tablet:min-h-40 max-narrow:px-4 max-narrow:py-5.5">
            <Image className="float-right w-10.5 h-10.5 rounded-xl mb-3 ml-2.5" src={icon} alt="" width={42} height={42} />
            <strong className="block text-[38px] text-orange mb-5.5 leading-none max-narrow:text-[clamp(25px,8vw,32px)]">{value}</strong>
            <span className="block text-sm leading-[1.4] max-narrow:break-words">{label}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
