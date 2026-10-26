import Image from "next/image";

const factors: [string, string, string, string][] = [
  ["/images/cataract/icon-ageing.svg", "#fee2d5", "Ageing", "Risk increases with age"],
  ["/images/cataract/icon-medicines.svg", "#dbeafe", "Medicines", "Prolonged usage of Steroid Medicines"],
  ["/images/cataract/icon-exposure.svg", "#fef3c7", "Exposure", "Excessive Exposure to Ultra Violet Rays"],
  ["/images/cataract/icon-chronic.svg", "#fee2d5", "Chronic Disease", "Presence of diseases like Diabetes"],
  ["/images/cataract/icon-trauma.svg", "#d1fae5", "Trauma", "Caused due to injury to eye or some trauma"],
  ["/images/cataract/icon-habits.svg", "#dbeafe", "Habits", "Habit of drinking alcohol or smoking"],
];

const rows = [factors.slice(0, 3), factors.slice(3, 6)];

export function RiskFactors() {
  return (
    <section className="bg-[#f5f0eb] px-[var(--page-gutter)] py-14">
      <div className="mx-auto flex max-w-225 flex-col items-center gap-3 text-center">
        <h2 className="text-[clamp(26px,3.2vw,40px)] leading-[1.2] text-navy">
          Understanding the <span className="text-orange">Risk Factors</span> for Cataracts
        </h2>
        <span className="h-0.75 w-20 rounded-[2px] bg-orange" />
        <p className="max-w-175 text-lg leading-[1.6] text-[#6b7280]">
          Identify and understand the key risk factors that contribute to the development of cataracts
        </p>
      </div>
      <div className="mx-auto mt-10 flex max-w-290 flex-col">
        {rows.map((row, i) => (
          <div key={i}>
            {i > 0 && <span className="block h-px w-full bg-[#e0d8cf]" />}
            <div className="grid grid-cols-3 divide-x divide-[#e0d8cf] max-tablet:grid-cols-1 max-tablet:divide-x-0 max-tablet:divide-y">
              {row.map(([icon, bg, title, desc]) => (
                <div key={title} className="flex flex-col items-center gap-3 px-8 py-7 text-center">
                  <span
                    className="grid size-13 shrink-0 place-items-center rounded-[26px]"
                    style={{ backgroundColor: bg }}
                  >
                    <Image src={icon} alt="" width={24} height={24} aria-hidden="true" />
                  </span>
                  <p className="text-[25px] font-bold text-navy">{title}</p>
                  <p className="text-lg leading-[1.5] text-[#6b7280]">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
