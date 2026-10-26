import Image from "next/image";

export function WhatIsSurgery() {
  return (
    <section className="bg-gradient-to-b from-[#fbfafc] to-[#f1f5f8] px-[var(--page-gutter)] py-20 max-narrow:py-12">
      <div className="mx-auto grid max-w-300 grid-cols-[1fr_1fr] items-center gap-16 max-tablet:grid-cols-1">
        <div>
          <h2 className="mb-5 text-[clamp(28px,3.6vw,46px)] font-bold uppercase leading-[1.1] text-[#151515]">
            What is <span className="text-orange">Cataract Surgery?</span>
          </h2>
          <div className="mb-8 flex flex-col gap-4 text-[#727274]">
            <p className="text-[20px] font-bold leading-[1.2]">
              Cataracts are clouding the natural, clear lens of the eye. It
              usually develops as we age, but occasionally, cataract
              formation may be seen in newborn babies and young ones too.
            </p>
            <p className="text-[18px] leading-[1.35]">
              These congenital cataracts could be the result of genetic
              tendencies, drug reaction caused during the developmental
              stage, eye infection, trauma or injury, etc. However, whatever
              may be the cause, cataract leads to a double or blurred vision
              making it difficult for an individual to perform his/her daily
              chores.
            </p>
            <p className="text-[18px] leading-[1.35]">
              As a caution, you should never let cataract become too severe,
              as any delay in seeking proper and timely treatment may leave
              you visually impaired for the rest of your life.
            </p>
          </div>
          <button
            type="button"
            className="inline-flex h-16 w-61 items-center justify-center gap-2.5 rounded-full bg-orange text-[22px] font-bold text-white transition-transform duration-200 [@media(hover:hover)]:hover:-translate-y-0.5 active:translate-y-px motion-reduce:transition-none"
          >
            <Image src="/images/cataract/icon-play.svg" alt="" width={24} height={24} aria-hidden="true" />
            Watch How it works
          </button>
        </div>
        <div className="relative h-109.5 overflow-hidden rounded-3xl max-narrow:h-70">
          <Image
            src="/images/cataract/eye-cross-section.png"
            alt="Cross-section illustration of a cataract being removed during surgery"
            fill
            className="object-cover"
            sizes="(min-width: 900px) 40vw, 90vw"
          />
          <button
            type="button"
            aria-label="Watch how cataract surgery works"
            className="absolute left-1/2 top-1/2 size-25.75 -translate-x-1/2 -translate-y-1/2"
          >
            <Image src="/images/cataract/icon-play-circle.svg" alt="" fill aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
