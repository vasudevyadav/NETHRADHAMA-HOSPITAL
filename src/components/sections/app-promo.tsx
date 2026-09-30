import Image from "next/image";
import { Eyebrow } from "@/components/shared/eyebrow";
import { AppDetailsButton } from "@/components/shared/interaction-provider";

export function AppPromo() {
  return (
    <section
      className="grid grid-cols-2 gap-13.75 items-center bg-navy text-white lg:py-16.25 py-10 px-[var(--page-gutter)] scroll-mt-6 max-tablet:grid-cols-1 max-tablet:gap-7.5"
      id="app"
    >
      <div>
        <Eyebrow>Eye care at your fingertips</Eyebrow>
        <h2 className="text-[clamp(32px,3vw,42px)] max-narrow:text-[26px]">
          From Appointment to Reports,{" "}
          <span className="text-orange"> All In One Place</span>
        </h2>
        <p className="text-[#b7c9da] text-base leading-[1.75]">
          Book your eye care appointment, view your reports and manage your
          visits, all through our mobile application.
        </p>
        <AppDetailsButton className="inline-block px-6 py-4 rounded-[35px] bg-white text-[#3a3a3a] text-base mt-2.5 [@media(hover:hover)]:hover:bg-[#eaf1f6] [@media(hover:hover)]:hover:-translate-y-0.5 transition-transform duration-200 motion-reduce:transition-none">
          Learn about the app &nbsp; →
        </AppDetailsButton>
        <h3 className="mt-8 mb-3.5 text-[19px]">DOWNLOAD THE APP</h3>
        <div className="flex gap-7 max-wide:gap-3.75 max-narrow:gap-3.5">
          <AppDetailsButton
            className="block p-0 border-0 bg-transparent rounded-[11px] [@media(hover:hover)]:hover:-translate-y-0.75 [@media(hover:hover)]:hover:shadow-[0_10px_20px_#0003] transition-transform duration-200 motion-reduce:transition-none"
            platform="App Store"
          >
            <Image
              src="/images/app-store.webp"
              alt="Download it from App Store"
              width={264}
              height={83}
              className="w-[185px] h-auto rounded-[11px] max-wide:w-[44%] max-tablet:w-[185px] max-narrow:w-[calc(50%-7px)]"
            />
          </AppDetailsButton>
          <AppDetailsButton
            className="block p-0 border-0 bg-transparent rounded-[11px] [@media(hover:hover)]:hover:-translate-y-0.75 [@media(hover:hover)]:hover:shadow-[0_10px_20px_#0003] transition-transform duration-200 motion-reduce:transition-none"
            platform="Play Store"
          >
            <Image
              src="/images/play-store.webp"
              alt="Download it from Play Store"
              width={265}
              height={83}
              className="w-[185px] h-auto rounded-[11px] max-wide:w-[44%] max-tablet:w-[185px] max-narrow:w-[calc(50%-7px)]"
            />
          </AppDetailsButton>
        </div>
      </div>
      <Image
        className="w-full h-auto max-tablet:max-w-[580px] max-tablet:justify-self-center"
        src="/App%20showcase.png"
        alt="Nethradhama app preview showing appointment booking, reports and video consultation"
        width={2328}
        height={2140}
        sizes="(max-width: 900px) 100vw, 45vw"
      />
    </section>
  );
}
