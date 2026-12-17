export function Consultation() {
  return (
    <section className="bg-[linear-gradient(180deg,#fdf3ea,#fbdfc2)] py-16 px-[var(--page-gutter)] scroll-mt-6 text-center" id="consultation">
      <h2 className="mx-auto max-w-[640px] text-[clamp(26px,3vw,40px)] leading-[1.2] text-navy">
        Your eyes deserve
        <br />
        a specialist&apos;s attention.
      </h2>
      <div className="mx-auto mt-7 flex max-w-[640px] flex-wrap items-center justify-between gap-4 rounded-full bg-white p-3 shadow-[0_14px_34px_#9c6b2f25] max-narrow:rounded-[22px]">
        <span className="flex items-center gap-3 pl-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#fde3cf] text-orange" aria-hidden="true">👁</span>
          <span className="text-left">
            <b className="block text-[15px] text-navy">Not sure which treatment you need?</b>
            <small className="block text-[13px] text-[#6b7a89]">Talk to us: 080 2608 8000</small>
          </span>
        </span>
        <a href="#appointment" className="shrink-0 rounded-full bg-orange px-6 py-3.5 text-[15px] font-bold text-white whitespace-nowrap transition-[background-color,transform] hover:bg-[#d95300] hover:-translate-y-0.5">
          Book a consultation +
        </a>
      </div>
    </section>
  );
}
