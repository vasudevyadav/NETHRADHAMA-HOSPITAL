import Image from "next/image";

const aftercareItems = [
  "Avoid rubbing or touching the eye constantly. It is normal to feel mild discomfort.",
  "Use the eye drops that the doctor has prescribed. Avoid over-the-counter medication.",
  "Some discomfort or irritation may occur after surgery. Any significant fluid discharge should be reported to the doctor immediately.",
  "Wear glasses prescribed by your ophthalmologist. They can protect your eyes from dust, water, and other irritants in the air.",
];

export function CataractAftercare() {
  return (
    <section className="bg-navy px-[var(--page-gutter)] py-20 max-narrow:py-12">
      <h2 className="mb-12 text-center text-[clamp(28px,3.4vw,50px)] leading-[1.2] text-white">
        Cataract Surgery <span className="text-orange">Aftercare</span>
      </h2>
      <div className="mx-auto grid max-w-290 grid-cols-[1fr_626px] gap-7 max-wide:grid-cols-1">
        <div className="flex flex-col gap-6 rounded-[20px] bg-white p-8 shadow-[0_4px_12px_#00000012]">
          <div className="flex items-center gap-4">
            <span className="grid size-13 shrink-0 place-items-center rounded-[26px] bg-orange">
              <Image src="/images/cataract/icon-circle-x.svg" alt="" width={26} height={26} aria-hidden="true" />
            </span>
            <p className="text-[30px] font-bold text-[#1a1d2e]">Cataract Surgery Aftercare</p>
          </div>
          <div className="text-[#6b7280]">
            <p className="mb-0 text-xl font-bold leading-[1.35]">
              Once a patient is admitted, he can go home the same day.
              However, a few aftercare precautions need to be taken:
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-[#6b7280]">
              {aftercareItems.map((item) => (
                <li key={item} className="text-lg leading-[1.5]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-sm font-semibold text-orange">Read More →</p>
        </div>
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-4 rounded-[20px] bg-white p-8 shadow-[0_4px_12px_#00000012]">
            <div className="flex items-center gap-4">
              <span className="grid size-13 shrink-0 place-items-center rounded-[26px] bg-navy">
                <Image src="/images/cataract/icon-video.svg" alt="" width={26} height={26} aria-hidden="true" />
              </span>
              <p className="text-[30px] font-bold leading-[1.1] text-[#1a1d2e]">
                Risks and Complications of Cataract Surgery
              </p>
            </div>
            <p className="text-lg text-[#6b7280]">
              While cataract treatment through surgery is generally safe,
              every surgery has some risks and complications.
            </p>
            <p className="text-sm font-semibold text-navy">Read More →</p>
          </div>
          <div className="flex flex-col gap-4 rounded-[20px] bg-white p-8 shadow-[0_4px_12px_#00000012]">
            <div className="flex items-center gap-4">
              <span className="grid size-13 shrink-0 place-items-center rounded-[26px] bg-navy">
                <Image src="/images/cataract/icon-circle-x.svg" alt="" width={26} height={26} aria-hidden="true" className="brightness-0 invert" />
              </span>
              <p className="text-[30px] font-bold text-[#1a1d2e]">Cataract Prevention</p>
            </div>
            <p className="text-lg text-[#6b7280]">
              While there is no proven way to prevent cataracts, you can take
              measures to delay their progression.
            </p>
            <p className="text-sm font-semibold text-navy">Read More →</p>
          </div>
        </div>
      </div>
    </section>
  );
}
