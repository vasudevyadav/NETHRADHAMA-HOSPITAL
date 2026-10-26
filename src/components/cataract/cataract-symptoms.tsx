import Image from "next/image";

const symptoms: {
  icon: string;
  bg: string;
  title: string;
  desc: string;
  photo: string;
}[] = [
  {
    icon: "/images/cataract/icon-symptom-eye.svg",
    bg: "#dbeafe",
    title: "Cloudy or Blurred Vision",
    desc: "Objects may appear fuzzy, and vision may feel foggy or unclear.",
    photo: "/images/cataract/symptom-cloudy-vision.jpg",
  },
  {
    icon: "/images/cataract/icon-symptom-sun.svg",
    bg: "#fee2d5",
    title: "Sensitivity to Light & Glare",
    desc: "Bright sunlight, headlights, or even indoor lighting can cause discomfort",
    photo: "/images/cataract/symptom-light-sensitivity.jpg",
  },
  {
    icon: "/images/cataract/icon-symptom-moon.svg",
    bg: "#d1fae5",
    title: "Poor Night Vision",
    desc: "Difficulty seeing in low light or during nighttime activities,",
    photo: "/images/cataract/symptom-night-vision.jpg",
  },
  {
    icon: "/images/cataract/icon-symptom-droplets.svg",
    bg: "#fee2d5",
    title: "Fading or Yellowed Colors",
    desc: "Colors may lose their vibrancy, appearing dull or washed out.",
    photo: "/images/cataract/symptom-fading-colors.jpg",
  },
  {
    icon: "/images/cataract/icon-symptom-circle.svg",
    bg: "#dbeafe",
    title: "Halos Around Lights",
    desc: "Seeing halos or rings around bright lights, especially at night.",
    photo: "/images/cataract/symptom-halos.jpg",
  },
  {
    icon: "/images/cataract/icon-symptom-layers.svg",
    bg: "#d1fae5",
    title: "Double Vision in One Eye",
    desc: "Some patients report seeing double images due to the clouded lens.",
    photo: "/images/cataract/symptom-double-vision.jpg",
  },
];

export function CataractSymptoms() {
  return (
    <section className="bg-[#f5f0eb] px-[var(--page-gutter)] py-20 max-narrow:py-12">
      <div className="mx-auto max-w-300">
        <div className="mx-auto mb-10 flex max-w-195 flex-col items-center gap-4 text-center">
          <h2 className="text-[clamp(26px,3.2vw,40px)] leading-[1.2] text-navy">
            The Most Common <span className="text-orange">Cataract Symptoms</span> Include:
          </h2>
          <p className="text-xl leading-[1.6] text-[#6b7280]">
            Cataract symptoms vary depending on the type and stage of the
            cataract. Common cataract signs and symptoms in the eye include:
          </p>
        </div>
        <div className="grid grid-cols-3 gap-5 max-tablet:grid-cols-2 max-narrow:grid-cols-1">
          {symptoms.map((s) => (
            <div
              key={s.title}
              className="flex gap-0 overflow-hidden rounded-xl bg-white shadow-[0_4px_8px_#00000012]"
            >
              <div className="flex-1 px-6 pb-6 pt-7">
                <span
                  className="mb-3 grid size-11 place-items-center rounded-[22px]"
                  style={{ backgroundColor: s.bg }}
                >
                  <Image src={s.icon} alt="" width={22} height={22} aria-hidden="true" />
                </span>
                <p className="mb-4 text-xl font-bold text-navy">{s.title}</p>
                <p className="text-lg leading-[1.15] text-[#6b7280]">{s.desc}</p>
              </div>
              <div className="relative h-43.5 w-33 shrink-0 self-center overflow-hidden rounded-r-[15px]">
                <Image src={s.photo} alt="" fill className="object-cover" sizes="131px" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
