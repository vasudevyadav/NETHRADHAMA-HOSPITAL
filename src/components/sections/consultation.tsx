import { ClockIcon, PhoneIcon } from "@heroicons/react/24/outline";

export function Consultation() {
  return (
    <section className="rounded-[40px] bg-linear-to-b from-[#faf5ef] to-[#ffe4ca] px-5 py-[clamp(32px,4vw,58px)] [font-family:system-ui,sans-serif] text-[#243675] max-narrow:rounded-[28px] scroll-mt-6 text-center" id="consultation">
      <h2 className="mx-auto max-w-[740px] text-[clamp(30px,3.9vw,56px)] font-medium! leading-[1.08] tracking-[-.04em]">
        Some Eye Problems Can&rsquo;t
        <br />
        Wait Until Morning.
      </h2>
      <div className="mx-auto mt-7 flex w-fit max-w-full flex-wrap items-center justify-between gap-4 rounded-full bg-white p-2 shadow-[0_14px_34px_#9c6b2f25] max-narrow:grid max-narrow:w-full max-narrow:gap-3 max-narrow:rounded-[22px] max-narrow:p-3">
        <span className="flex items-center gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#fde3cf] text-orange" aria-hidden="true"><ClockIcon className="size-5" /></span>
          <span className="text-left">
            <b className="block text-[14px] font-medium">24-Hour Emergency Eye Care</b>
            <small className="block text-[13px] text-[#6b7a89]">We&rsquo;re open 24 hours, 7 days a week for all your immediate eye concerns.</small>
          </span>
        </span>
        <a href="tel:+919845195898" className="inline-flex shrink-0 items-center gap-3 rounded-full bg-orange py-1.5 pl-5 pr-1.5 text-[14px] font-medium text-white transition-[background-color,transform] hover:bg-[#d95300] hover:-translate-y-0.5 max-narrow:min-h-11 max-narrow:justify-between max-narrow:text-left">
          Call 98451 95898
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-[#243675]"><PhoneIcon className="size-4 stroke-2" aria-hidden="true" /></span>
        </a>
      </div>
    </section>
  );
}
