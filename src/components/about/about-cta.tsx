import Image from "next/image";
import { Eyebrow } from "@/components/shared/eyebrow";
import { BookingLink } from "@/components/shared/interaction-provider";

const avatars = [
  "/images/about/cta-avatar1.webp",
  "/images/about/cta-avatar2.webp",
  "/images/about/cta-avatar3.webp",
];

export function AboutCta() {
  return (
    <section className="relative overflow-hidden bg-orange px-[var(--page-gutter)] py-[59.5px]">
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -top-15 right-20 select-none text-[420px] leading-none text-white/5 max-tablet:hidden"
      >
        👁
      </p>
      <div className="relative z-1 flex flex-wrap items-center justify-between gap-10 max-tablet:flex-col max-tablet:items-start">
        <div className="min-w-0 max-w-130">
          <Eyebrow dash={false} className="text-white!">
            Nethradhama Eye Hospital
          </Eyebrow>
          <h2 className="mb-3 text-[clamp(23px,2.6vw,38px)] leading-[1.15] text-white">
            Ready to See Life <span className="text-navy">More Clearly?</span>
          </h2>
          <p className="text-[17px] leading-[1.55] text-white">
            Book a specialist consultation today — expert eye care,
            compassionate service, and a team that puts your vision first.
          </p>
        </div>
        <div className="flex flex-col items-end gap-5 max-tablet:items-start">
          <div className="flex flex-wrap items-center gap-3.5">
            <BookingLink className="flex items-center gap-3 rounded-full bg-white py-3.5 pl-6 pr-5 text-base font-bold text-orange shadow-[0_8px_12px_#06234430]">
              Book an Appointment
              <span className="grid h-7 w-7 place-items-center rounded-[14px] bg-orange text-white">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            </BookingLink>
            <a
              className="flex items-center gap-2.5 rounded-full border-[1.5px] border-white/25 bg-navy px-5.5 py-3.5 text-base font-bold text-white"
              href="tel:+919845195898"
            >
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z" /></svg>
              Eye Emergency: +91 98451 95898
            </a>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center">
              {avatars.map((src, index) => (
                <Image
                  key={src}
                  src={src}
                  alt=""
                  width={36}
                  height={36}
                  className="-mr-2.5 h-9 w-9 rounded-full border-2 border-orange"
                  style={{ zIndex: avatars.length - index }}
                />
              ))}
              <span className="z-0 grid h-9 w-9 place-items-center rounded-full border-2 border-orange bg-navy text-[11px] font-bold text-white">
                10L+
              </span>
            </div>
            <div>
              <p className="flex items-center gap-1 text-sm text-white">
                <span aria-hidden="true">★★★★★</span>
                <b>4.9</b>
              </p>
              <p className="mt-0.5 text-[13px] text-white/70">
                Trusted by 10 lakh+ happy patients
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
