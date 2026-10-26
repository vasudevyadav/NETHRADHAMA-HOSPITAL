import Image from "next/image";

const tabs: [string, string, string][] = [
  ["/images/cataract/icon-lens-monofocal.svg", "Monofocal", "Lens"],
  ["/images/cataract/icon-lens-toric.svg", "Astigmatism-", "Correcting/Toric Lens"],
  ["/images/cataract/icon-lens-multifocal.svg", "Multifocal/Trifocal", "Lens"],
  ["/images/cataract/icon-lens-edof.svg", "Extended Depth of", "Focus Lenses"],
];

const benefits = ["Treats Minor Illnesses", "Performs Routine Health Tests", "Best Lasik Treatment"];

export function LensOptions() {
  return (
    <section className="relative overflow-hidden bg-ice px-[var(--page-gutter)] py-20 max-narrow:py-12">
      <div
        aria-hidden="true"
        className="absolute left-1.25 top-3.5 h-60 w-72"
      >
        <Image src="/images/cataract/icon-dotted-pattern.svg" alt="" fill />
      </div>
      <h2 className="relative z-1 mb-10 text-center text-[clamp(28px,3.4vw,50px)] text-navy">
        Cataract Surgery <span className="text-orange">Lens</span> Options
      </h2>
      <div className="relative z-1 mx-auto max-w-290 rounded-[30px] bg-white p-9 shadow-[0_20px_50px_#0623440f] max-tablet:p-6">
        <div className="mb-10 grid grid-cols-4 gap-1.75 max-tablet:grid-cols-2 max-narrow:grid-cols-1">
          {tabs.map(([icon, line1, line2], index) => (
            <div
              key={line1}
              className={`relative flex flex-col items-center gap-4 rounded-[30px] px-2 pb-5 pt-9 text-center ${
                index === 0 ? "bg-orange" : "bg-[#e6e7e8]"
              }`}
            >
              <Image src={icon} alt="" width={70} height={55} aria-hidden="true" className={index !== 0 ? "opacity-80" : ""} />
              <p className={`text-[22px] font-bold leading-[1.28] ${index === 0 ? "text-white" : "text-[#111]"}`}>
                {line1}
                <br />
                {line2}
              </p>
              {index === 0 && (
                <span className="absolute -bottom-2 left-1/2 h-3 w-6 -translate-x-1/2 bg-orange [clip-path:polygon(0_0,100%_0,50%_100%)]" />
              )}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-[1fr_505px] gap-16 max-wide:grid-cols-1">
          <div>
            <h3 className="mb-6 text-[30px] font-bold text-[#111]">Monofocal Lens</h3>
            <div className="mb-6 flex flex-col gap-7 text-lg leading-[1.45] text-[#666]">
              <p>
                A monofocal lens is a standard lens that can improve your
                distance vision. However, you may need glasses for
                intermediate vision.
              </p>
              <p>
                Sed ut perspiciatis unde omnis iste natus error sit
                voluptatem acusantium doloremque laudantium.
              </p>
            </div>
            <ul className="flex flex-col gap-4">
              {benefits.map((b) => (
                <li key={b} className="flex items-center gap-3.5 text-[17px] font-bold text-[#111]">
                  <Image src="/images/cataract/icon-lens-check.svg" alt="" width={16} height={18} aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative h-100 overflow-hidden rounded-[30px] bg-navy max-wide:h-70">
            <div className="absolute inset-y-1 inset-x-5 overflow-hidden rounded-[28px]">
              <Image
                src="/images/cataract/lens-iol.png"
                alt="Monofocal intraocular lens (IOL) implant"
                fill
                className="object-cover"
                sizes="(min-width: 1150px) 500px, 90vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
