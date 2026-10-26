import Image from "next/image";
import Link from "next/link";

function HeroTitle() {
  return (
    <div className="min-w-0">
      <h1 className="mb-4 text-[clamp(30px,4vw,48px)] font-extrabold leading-none text-white">
        Cataract Surgery
      </h1>
      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[15px] max-narrow:text-[13px]">
        <span className="font-medium text-orange">Home</span>
        <span className="text-white">&gt;</span>
        <Link href="/treatments" className="font-medium text-orange">
          Treatment
        </Link>
        <span className="text-white">&gt;</span>
        <span className="text-white">Cataract Surgery</span>
      </div>
    </div>
  );
}

function HeroActions() {
  return (
    <div className="flex flex-wrap items-center gap-4 max-narrow:w-full max-narrow:flex-col max-narrow:items-stretch">
      <a
        href="tel:+919845195898"
        className="flex items-center gap-3 rounded-full bg-white py-3 pl-4 pr-6 shadow-[0_2px_4px_#00000014] max-narrow:w-full"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-orange">
          <Image src="/images/cataract/icon-phone.svg" alt="" width={18} height={18} aria-hidden="true" />
        </span>
        <span className="flex flex-col gap-0.5">
          <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#8a9bb5]">
            Call us
          </span>
          <span className="text-base font-bold whitespace-nowrap text-orange">+91 98451 95898</span>
        </span>
      </a>
      <div className="flex w-fit items-center gap-1 rounded-full bg-navy px-3 py-2 max-narrow:self-start">
        {["icon-printer", "icon-image", "icon-share"].map((icon) => (
          <span
            key={icon}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15"
          >
            <Image src={`/images/cataract/${icon}.svg`} alt="" width={18} height={18} aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function CataractHero() {
  return (
    <section className="relative overflow-hidden bg-[#f2f5f9] max-narrow:pb-10">
      <div className="relative h-139 w-full max-tablet:h-110 max-narrow:h-72">
        <Image
          src="/images/cataract/hero-surgery.jpg"
          alt="Close-up of a cataract surgery procedure on a patient's eye"
          fill
          priority
          className="object-cover max-narrow:object-[68%_center]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#07172d99_0%,transparent_62%)] max-narrow:bg-[linear-gradient(180deg,transparent_35%,#07172d66_100%)]" />
        <div className="absolute inset-x-0 bottom-10 z-1 flex items-end justify-between gap-8 px-[var(--page-gutter)] max-narrow:hidden">
          <HeroTitle />
          <HeroActions />
        </div>
      </div>
      <div className="relative z-1 mx-[var(--page-gutter)] -mt-9 hidden flex-col items-stretch gap-5 rounded-2xl bg-[#062344ee] px-5 py-6 shadow-[0_20px_50px_#00234530] backdrop-blur-sm max-narrow:flex">
        <HeroTitle />
        <HeroActions />
      </div>
    </section>
  );
}
