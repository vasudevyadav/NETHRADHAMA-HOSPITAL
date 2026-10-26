"use client";

import { useState } from "react";
import Image from "next/image";
import { Eyebrow } from "@/components/shared/eyebrow";
import { ContactButton } from "@/components/shared/interaction-provider";
import { arrowButtonClass } from "@/components/shared/arrow-button";

const cards = [
  {
    key: "mission",
    icon: "/images/about/icon-target.svg",
    title: "Our Mission",
    copy: "Follow stringent ethical practices and provide value for money. Practice transparency in all our services. Prioritise quality without compromise and uphold our tradition of care.",
    gradient: "from-[#064285] to-navy",
  },
  {
    key: "vision",
    icon: "/images/about/icon-eye-vision.svg",
    title: "Our Vision",
    copy: "To be the most trusted healthcare partner, inspiring innovation through compassionate service — making every patient interaction meaningful and impactful.",
    gradient: "from-[#064285] to-navy",
  },
  {
    key: "values",
    icon: "/images/about/icon-star.svg",
    title: "Our Values",
    copy: "Integrity, compassion, and excellence guide everything we do. We value patient dignity, teamwork, and a commitment to continuous improvement in all areas of healthcare.",
    gradient: "from-[#984e1d] to-navy",
  },
];

function CardStack({ active }: { active: number }) {
  const card = cards[active];

  return (
    <article
      key={card.key}
      className={`animate-slide-appear flex h-[444px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b px-8 py-10 text-center text-white shadow-[0_8px_22px_#00234535] ${card.gradient} max-narrow:h-auto`}
      aria-live="polite"
    >
      <span className="grid h-15 w-15 shrink-0 place-items-center rounded-full bg-navy-deep">
        <Image src={card.icon} alt="" width={28} height={28} />
      </span>
      <b className="mt-6 text-2xl">{card.title}</b>
      <p className="mt-5 max-w-95 text-base leading-[1.75] text-[#e7eaed]">
        {card.copy}
      </p>
    </article>
  );
}

export function CorePurpose() {
  const [active, setActive] = useState(1);

  return (
    <section id="core-purpose" className="bg-ice">
      <div className="px-[var(--page-gutter)] py-20 max-narrow:py-12">
        <div className="grid w-full grid-cols-[.9fr_1.1fr] items-center gap-16.25 max-tablet:grid-cols-1 max-tablet:gap-12">
          <div>
            <CardStack active={active} />
            <div
              className="mt-5 flex items-center gap-3"
              aria-label={`Core purpose ${active + 1} of ${cards.length}`}
            >
              {cards.map((card, index) => (
                <button
                  type="button"
                  key={card.key}
                  aria-label={`Show ${card.title}`}
                  aria-current={active === index ? "step" : undefined}
                  onClick={() => setActive(index)}
                  className={`h-1.5 rounded-full transition-[width,background-color] duration-500 ${active === index ? "w-14 bg-orange" : "w-7 bg-[#bdc9d5] hover:bg-navy"}`}
                />
              ))}
            </div>
          </div>
          <div className="min-w-0">
            <Eyebrow>Our core purpose</Eyebrow>
            <h2 className="mb-6 text-[clamp(23px,3vw,40px)] leading-[1.25] text-navy">
              Unveiling{" "}
              <span className="text-orange">Our Vision, Mission,</span> and{" "}
              <span className="text-orange">Values</span>
            </h2>
            <p className="mb-8 text-base leading-[1.75] text-[#353535]">
              At Nethradhama Eye Hospital, we don&apos;t just care for eyes — we
              help people see life more clearly. We believe great eye care
              starts with understanding you. That&apos;s why we take the time to
              listen to your concerns, understand your vision needs, and guide
              you towards personalised care.
            </p>
            <ContactButton
              className={arrowButtonClass(false)}
              title="Get in touch with Nethradhama"
            >
              Get In Touch →
            </ContactButton>
          </div>
        </div>
      </div>
    </section>
  );
}
