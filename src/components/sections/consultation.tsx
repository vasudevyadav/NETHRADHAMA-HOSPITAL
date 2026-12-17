import { EyeIcon, PlusIcon } from "@heroicons/react/24/outline";

export function Consultation() {
  return (
    <section className="rounded-[40px] bg-linear-to-b from-[#faf5ef] to-[#ffe4ca] px-5 py-[clamp(32px,4vw,58px)] [font-family:system-ui,sans-serif] text-[#243675] max-narrow:rounded-[28px] scroll-mt-6 text-center" id="consultation">
      <h2 className="mx-auto max-w-[740px] text-[clamp(30px,3.9vw,56px)] font-medium! leading-[1.08] tracking-[-.04em]">
        Your eyes deserve
        <br />
        a specialist&apos;s attention.
      </h2>
      <div className="mx-auto mt-7 flex w-fit max-w-full flex-wrap items-center justify-between gap-4 rounded-full bg-white p-2 shadow-[0_14px_34px_#9c6b2f25] max-narrow:grid max-narrow:w-full max-narrow:gap-3 max-narrow:rounded-[22px] max-narrow:p-3">
        <span className="flex items-center gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#fde3cf] text-orange" aria-hidden="true"><EyeIcon className="size-5" /></span>
          <span className="text-left">
            <b className="block text-[14px] font-medium">Not sure which treatment you need?</b>
            <small className="block text-[13px] text-[#6b7a89]">Talk to us: <a href="tel:+918026088000">080 2608 8000</a></small>
          </span>
        </span>
        <a href="#appointment" className="inline-flex shrink-0 items-center gap-3 rounded-full bg-orange py-1.5 pl-5 pr-1.5 text-[14px] font-medium text-white transition-[background-color,transform] hover:bg-[#d95300] hover:-translate-y-0.5 max-narrow:min-h-11 max-narrow:justify-between max-narrow:text-left">
          Book a consultation
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-[#243675]"><PlusIcon className="size-4 stroke-2" aria-hidden="true" /></span>
        </a>
      </div>
    </section>
  );
}
