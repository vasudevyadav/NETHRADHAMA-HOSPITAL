import Image from "next/image";
import Link from "next/link";

export function CataractHero() {
  return (
    <section className="relative bg-[#f2f5f9] pb-23 max-narrow:pb-30">
      <div className="relative h-139 w-full max-tablet:h-110 max-narrow:h-90">
        <Image
          src="/images/cataract/hero-surgery.jpg"
          alt="Close-up of a cataract surgery procedure on a patient's eye"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </div>
      <div className="relative z-1 mx-[var(--page-gutter)] -mt-14 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-[#062344dd] px-10 py-9 shadow-[0_20px_50px_#00234530] backdrop-blur-sm max-narrow:px-6 max-narrow:py-7">
        <div>
          <h1 className="mb-4 text-[clamp(30px,4vw,48px)] font-extrabold leading-none text-white">
            Cataract Surgery
          </h1>
          <div className="flex items-center gap-1.5 text-[15px]">
            <span className="font-medium text-orange">Home</span>
            <span className="text-white">&gt;</span>
            <Link href="/treatments" className="font-medium text-orange">
              Treatment
            </Link>
            <span className="text-white">&gt;</span>
            <span className="text-white">Cataract Surgery</span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="tel:+919845195898"
            className="flex items-center gap-3 rounded-full bg-white py-3 pl-4 pr-6 shadow-[0_2px_4px_#00000014]"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-orange">
              <Image src="/images/cataract/icon-phone.svg" alt="" width={18} height={18} aria-hidden="true" />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#8a9bb5]">
                Call us
              </span>
              <span className="text-base font-bold text-orange">+91 98451 95898</span>
            </span>
          </a>
          <div className="flex items-center gap-1 rounded-full bg-navy px-3 py-2">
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
      </div>
    </section>
  );
}
