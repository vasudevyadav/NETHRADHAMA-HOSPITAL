import { PlusIcon } from "@heroicons/react/24/outline";
import { InfoButton } from "@/components/shared/interaction-provider";
import { TechnologyEye } from "./technology-eye";

const points: { title: string; device: string; copy: string; position: string }[] = [
  { title: "Cataract Lens Power Test", device: "Zeiss IOLMaster 700", copy: "Measures every cataract eye, precise lens power calculation, fewer glasses after surgery, non-contact, quick scan.", position: "left-[18%] top-[37.5%] w-[18%]" },
  { title: "Bladeless Laser Cataract Surgery", device: "Lensar Femtosecond Laser", copy: "Bladeless cataract steps, laser-precise lens opening, gentler lens fragmentation, suits premium IOL planning.", position: "left-[11%] top-[70%] w-[22%]" },
  { title: "Flapless Glasses Removal Surgery", device: "Zeiss VisuMax 800", copy: "Flapless laser vision correction, small keyhole incision, quick return to routine, lower dry-eye risk than LASIK.", position: "left-[66%] top-[31%] w-[26%]" },
  { title: "Cornea Mapping & Strength Test", device: "Pentacam AXL Wave + Corvis ST", copy: "Checks LASIK/SMILE suitability, maps full cornea shape, measures corneal strength, flags keratoconus risk early.", position: "left-[67%] top-[70%] w-[24%]" },
];

export function Technology() {
  return (
    <section className="relative isolate overflow-hidden rounded-[40px] bg-white px-[5.1%] py-[6.25%] font-[system-ui,sans-serif] text-[#505c73] scroll-mt-6 tablet:aspect-[1.45] max-tablet:py-10 max-narrow:py-6 max-narrow:rounded-[28px]" id="technology">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 max-tablet:hidden">
        {["w-2/5", "w-3/5", "w-4/5"].map((width, index) => (
          <div key={width} className={`absolute left-1/2 top-[58.3%] aspect-square -translate-x-1/2 -translate-y-1/2 ${width}`}>
            <div className={`h-full rounded-full border border-[#efe3db] motion-safe:animate-[technology-ring-pulse_6s_ease-in-out_infinite] ${["", "[animation-delay:700ms]", "[animation-delay:1400ms]"][index]}`} />
          </div>
        ))}
      </div>
      <div className="flex items-start justify-between gap-3.5 tablet:gap-6 max-tablet:flex-wrap">
        <h2 className="text-[clamp(32px,3.9vw,58px)] font-medium! leading-[1.08] tracking-[-.04em] text-[#131e39]">
          Technology that<br />
          <span className="text-[#d67437]">Shapes Your Eye Treatment</span>
        </h2>
        <p className="w-[27%] pt-2 text-[clamp(14px,1.2vw,17px)] leading-[1.45] max-tablet:w-full max-tablet:max-w-[420px]">From the first test to the final surgery, each step of your treatment relies on equipment chosen for accuracy and safety.</p>
      </div>
      <div className="relative mx-auto mt-6 aspect-[4/5] w-[min(68%,250px)] max-narrow:w-[min(58%,180px)] tablet:absolute tablet:left-1/2 tablet:top-[57.4%] tablet:mt-0 tablet:w-[26%] tablet:-translate-x-1/2 tablet:-translate-y-1/2">
        <TechnologyEye />
      </div>
      <div className="grid gap-6 max-narrow:gap-4 max-tablet:mt-4 max-tablet:grid-cols-2 max-narrow:grid-cols-1">
        {points.map((point) => (
          <div key={point.title} className={`tablet:absolute ${point.position} max-tablet:w-auto`}>
            <h3 className="flex items-baseline gap-2 text-[clamp(16px,1.4vw,21px)] font-medium leading-tight text-[#d67437]">
              <span className="size-2 shrink-0 self-center rounded-full bg-orange" aria-hidden="true" />
              {point.title}
            </h3>
            <p className="mt-2 text-[clamp(13px,1vw,15px)] leading-[1.45]"><b className="font-semibold text-[#233981]">{point.device}</b> - {point.copy}</p>
            <InfoButton className="mt-2 inline-flex items-center gap-1 text-[14px] text-[#233981]" title={point.title} content={<p><b>{point.device}</b> – {point.copy}</p>}>
              Learn more <PlusIcon aria-hidden="true" className="size-3.5 stroke-[2.5]" />
            </InfoButton>
          </div>
        ))}
      </div>
    </section>
  );
}
