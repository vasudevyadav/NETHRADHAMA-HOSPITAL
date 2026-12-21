import Image from "next/image";
import { ArrowButton } from "@/components/shared/arrow-button";
import { CountUp } from "@/components/shared/count-up";
import { CameraIcon, MapPinIcon, PlayIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";

const stats: [number, string, string][] = [
  [31, "+", "Years of Experience"],
  [5, "L+", "Cataract Surgeries"],
  [1, "L+", "Refractive Surgeries"],
];

export function Hero() {
  return (
    <section
      className="motion-hero relative mt-6 min-h-[780px] overflow-hidden rounded-[42px] bg-navy max-tablet:min-h-[720px] max-tablet:rounded-[34px] max-narrow:mt-3 max-narrow:min-h-[760px] max-narrow:rounded-[28px]"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-y-0 right-0 w-[85%] [mask-image:linear-gradient(to_right,transparent_0%,#000_34%)] max-tablet:w-full max-tablet:[mask-image:none]">
        <Image
          src="/images/supplied/blue-eye-hero.jpg"
          alt=""
          fill
          preload
          sizes="(max-width: 900px) 100vw, 85vw"
          className="object-cover object-left"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#082342_0%,#082342f7_29%,#082342c4_46%,#08234252_67%,transparent_90%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,#051b33aa_0%,transparent_35%,transparent_75%,#051b334d_100%)]" />

      <div className="absolute right-5 top-[170px] z-1 flex items-center gap-3 rounded-full border border-white/30 bg-[#263b518f] py-2.5 pl-3 pr-5 text-white shadow-[0_10px_30px_#00162b33] backdrop-blur-md max-tablet:hidden">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-navy" aria-hidden="true"><ShieldCheckIcon className="h-5 w-5 stroke-[1.8]" /></span>
        <span className="text-[14px] font-semibold">First NABH-accredited hospital in India</span>
      </div>

      <div className="relative z-1 flex min-h-[780px] w-[68%] -translate-y-2 flex-col justify-center gap-5 px-[72px] pb-10 pt-28 text-white max-tablet:min-h-[720px] max-tablet:w-[80%] max-tablet:px-10 max-narrow:min-h-[760px] max-narrow:w-full max-narrow:translate-y-0 max-narrow:px-6 max-narrow:pb-8 max-narrow:pt-36">
        <p className="motion-hero-item motion-hero-eyebrow inline-flex w-fit items-center rounded-full border border-white/60 px-4 py-1.5 text-[12px] font-normal">
          Trusted for 31+ Years · Bangalore &amp; Karnataka
        </p>
        <h1 id="hero-title" className="motion-hero-item motion-hero-title max-w-[980px] [font-family:Arial,sans-serif] text-[clamp(50px,6vw,86px)] font-normal leading-[1.03] tracking-normal max-narrow:text-[clamp(32px,10vw,58px)]">
          <span className="block origin-left scale-x-[1.055] max-narrow:scale-x-100">Super Speciality</span>
          <span className="block origin-left scale-x-[1.075] max-narrow:scale-x-100">Eye Hospital.</span>
        </h1>
        <p className="motion-hero-item max-w-[540px] [font-family:Arial,sans-serif] text-[20px] leading-[1.45] text-[#e1e9f0] max-narrow:text-[17px]">
          <span className="block">Cataract · LASIK &amp; SMILE Pro · Paediatric &amp; Squint</span>
          <span className="block">Glaucoma · Cornea · Uvea · Retina</span>
          <span className="block font-bold text-white">8 Hospitals &amp; 10 Vision Centers</span>
        </p>
        <div className="motion-hero-item mt-2 flex flex-wrap items-center gap-4 max-narrow:grid max-narrow:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] max-narrow:gap-2">
          <ArrowButton
            href="#appointment"
            className="bg-white! text-navy! max-narrow:min-h-11 max-narrow:gap-1.5 max-narrow:px-2 max-narrow:py-2 max-narrow:text-xs max-narrow:[&_b]:text-base [@media(hover:hover)]:hover:bg-[#eef2f6]!"
          >
            Book a visit
          </ArrowButton>
          <a
            href="#treatments"
            className="inline-flex items-center gap-3 rounded-full border border-white/50 px-6 py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-white/10 max-narrow:min-h-11 max-narrow:justify-center max-narrow:gap-1.5 max-narrow:px-2 max-narrow:py-2 max-narrow:text-xs max-narrow:[&_b]:text-base"
          >
            Explore treatments <b className="text-xl font-normal leading-none">↗</b>
          </a>
        </div>
        <div className="motion-hero-item mt-7 flex flex-wrap gap-14 max-narrow:grid max-narrow:grid-cols-3 max-narrow:gap-2">
          {stats.map(([value, suffix, label]) => (
            <div key={label}>
              <strong className="block text-[38px] font-normal leading-none max-narrow:text-[clamp(19px,5.3vw,25px)]">
                <CountUp value={value} suffix={suffix} />
              </strong>
              <small className="mt-1.5 block text-[14px] text-[#b9c8d6] max-narrow:text-[11px]">{label}</small>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-[194px] right-[72px] z-1 flex items-center gap-3 max-tablet:hidden">
        <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-white/35 text-white transition-colors hover:bg-white/15"><CameraIcon className="h-4 w-4" /></a>
        <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="grid h-10 w-10 place-items-center rounded-full border border-white/35 text-white transition-colors hover:bg-white/15"><PlayIcon className="h-4 w-4" /></a>
        <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-white/35 text-white transition-colors hover:bg-white/15">f</a>
      </div>
      <div className="absolute bottom-[112px] right-[72px] z-1 flex items-center gap-3 rounded-2xl border border-white/25 bg-[#263b518f] px-5 py-3.5 text-white shadow-[0_10px_30px_#00162b26] backdrop-blur-md max-tablet:hidden">
        <MapPinIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="text-[13px] leading-[1.35]">
          <b className="block font-bold">Centre of Excellence, Jayanagar</b>
          #256/14 Kanakapura Main Rd, Bengaluru 560070
        </span>
      </div>
    </section>
  );
}
