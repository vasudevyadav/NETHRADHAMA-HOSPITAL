import Image from "next/image";

const procedures: [string, string, string][] = [
  [
    "/images/cataract/procedure-conventional.jpg",
    "Conventional Cataract Surgery",
    "When you choose to do a conventional cataract surgery, the ophthalmologist will create a rather large incision in the eye and remove the cataract.",
  ],
  [
    "/images/cataract/procedure-micro-incision.jpg",
    "Micro-incision Cataract Surgery",
    "Unlike the conventional method of cataract eye surgery, the incision is smaller, and ultrasonic energy is used to remove the cloudy lens.",
  ],
  [
    "/images/cataract/procedure-laser.jpg",
    "Laser Cataract Surgery",
    "A femtosecond laser is used to create a precise incision and remove the cloudy lens. Once removed, a silicon or acrylic lens is inserted in place of the original lens.",
  ],
];

export function CataractProcedure() {
  return (
    <section className="bg-white px-[var(--page-gutter)] py-20 max-narrow:py-12">
      <div className="mx-auto max-w-290 text-center">
        <h2 className="mb-3 text-[clamp(26px,3.2vw,40px)] leading-[1.2] text-[#272727]">
          The Cataract <span className="text-orange">Procedure</span>
        </h2>
        <p className="mb-14 text-xl text-[#2c2c2c]">
          There are 3 ways to do cataract removal. These include:
        </p>
        <div className="grid grid-cols-3 gap-10 text-left max-tablet:grid-cols-1">
          {procedures.map(([photo, title, desc]) => (
            <div
              key={title}
              className="rounded-[20px] bg-white pb-8 shadow-[0_0_11px_#0000000a]"
            >
              <div className="relative mb-7 h-66 overflow-hidden rounded-t-[20px]">
                <Image src={photo} alt={title} fill className="object-cover" sizes="(min-width: 900px) 30vw, 90vw" />
                <div className="absolute inset-x-6 bottom-6 grid h-15 place-items-center rounded-2xl bg-orange px-4 text-center">
                  <p className="text-[22px] font-bold text-white">{title}</p>
                </div>
              </div>
              <p className="mx-auto mb-6 max-w-85 text-center text-lg leading-[1.1] text-[#6b7280]">
                {desc}
              </p>
              <p className="text-center text-[15px] font-semibold text-[#0f2557]">
                Learn More →
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
