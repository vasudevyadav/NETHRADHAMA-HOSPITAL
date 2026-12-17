import Image from "next/image";
import Link from "next/link";
import { InstitutionalHero } from "@/components/shared/institutional-hero";

const diagnostic = [
  ["OCT Imaging", "High-resolution retinal and optic-nerve scans that support early, detailed diagnosis.", "/images/equipment/topcon-oct.png"],
  ["Corneal Topography", "A precise map of the corneal surface used for refractive and corneal-care planning.", "/images/equipment/pentacam.png"],
  ["Optical Biometry", "Accurate eye measurements that help specialists select an appropriate intraocular lens.", "/images/equipment/zeiss-iolmaster.png"],
  ["Digital Fundus Imaging", "Detailed photographs that help document and monitor retinal health over time.", "/images/equipment/topcon-ffa.png"],
  ["Quantel B-scan", "Ophthalmic B-scan ultrasound system.", "/images/equipment/quantel-bscan.png"],
  ["Tomey Pachymeter", "Corneal thickness measurement.", "/images/equipment/tomey-pachymeter.png"],
  ["Tomey Specular Microscope", "Corneal endothelial imaging.", "/images/equipment/tomey-specular.png"],
  ["Zeiss Humphrey Field Analyzer", "Visual field testing system.", "/images/equipment/zeiss-humphrey.png"],
] as const;

const treatment = [
  ["Phacoemulsification System", "Micro-incision cataract technology designed for controlled, efficient lens removal.", "/images/equipment/legion-phaco.png"],
  ["Femtosecond Laser", "Image-guided laser precision for selected cataract and vision-correction procedures.", "/images/about/tech-lensar-laser.webp"],
  ["Advanced Operating Microscope", "Enhanced visualisation supports accuracy throughout delicate eye procedures.", "/images/cataract/procedure-micro-incision.jpg"],
  ["Dorc Vitrectomy Machine", "Vitreoretinal surgery system.", "/images/equipment/dorc-vitrectomy.png"],
  ["Zeiss Green Laser with LIO", "Green laser system with indirect ophthalmoscope.", "/images/equipment/zeiss-green-laser.png"],
  ["Zeiss YAG Laser", "Ophthalmic YAG laser system.", "/images/equipment/zeiss-yag.png"],
] as const;

function EquipmentCard({ item, index }: { item: (typeof diagnostic)[number] | (typeof treatment)[number]; index: number }) {
  return (
    <article className="group overflow-hidden rounded-[20px] border border-[#dce4eb] bg-white shadow-[0_10px_30px_#0623440b] transition-[transform,box-shadow] [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:shadow-[0_18px_40px_#0623441a]">
      <div className="relative h-52 overflow-hidden bg-[#eef3f7]">
        <Image src={item[2]} alt={item[0]} fill className="object-contain p-5 transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-105" sizes="(min-width: 900px) 30vw, 90vw" />
        <span className="absolute left-4 top-4 grid size-10 place-items-center rounded-full bg-orange font-bold text-white">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="p-6">
        <h3 className="text-xl text-navy">{item[0]}</h3>
        <p className="mt-3 text-sm leading-[1.65] text-[#627086]">{item[1]}</p>
        <Link href="/#appointment" className="mt-5 inline-flex font-bold text-orange">Ask your doctor →</Link>
      </div>
    </article>
  );
}

export function EquipmentPageContent() {
  return (
    <>
      <InstitutionalHero eyebrow="Advanced eye-care technology" title="Technology Behind" accent="Your Eye Care." description="Explore the diagnostic and surgical equipment our specialists use to understand your eyes, plan care and support precise treatment." image="/images/cataract/hero-surgery.jpg" imageAlt="Advanced eye surgery technology" badge="Technology selected to support safer, informed care" />

      <section id="page-content" className="bg-cream px-[var(--page-gutter)] py-20 max-narrow:py-12">
        <div className="mx-auto grid max-w-300 grid-cols-[.8fr_1.2fr] items-center gap-14 max-tablet:grid-cols-1 max-tablet:gap-8">
          <div className="relative mx-auto grid size-54 place-items-center rounded-full border-[22px] border-white bg-[#f9e8dc] shadow-[0_18px_45px_#06234410]">
            <span className="text-7xl text-orange">◎</span>
          </div>
          <div>
            <p className="mb-3 font-bold uppercase tracking-[.14em] text-orange">Equipment &amp; your care</p>
            <h2 className="text-[clamp(30px,4vw,46px)] leading-[1.13] text-navy">Understand How Equipment Supports Care</h2>
            <p className="mt-5 text-lg leading-[1.75] text-[#596578]">Technology supports your specialist—it does not replace clinical judgement. Each investigation is selected according to your symptoms, diagnosis and treatment plan, and your doctor will explain why it is useful for you.</p>
            <div className="mt-7 grid grid-cols-2 gap-4 max-narrow:grid-cols-1">
              {[["01", "Sharper diagnostic detail"], ["02", "Personalised treatment planning"]].map(([n, text]) => <div key={n} className="rounded-2xl bg-white p-5 shadow-[0_8px_22px_#0623440a]"><b className="text-orange">{n}</b><p className="mt-2 font-bold text-navy">{text}</p></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ice px-[var(--page-gutter)] py-20 max-narrow:py-12">
        <div className="mx-auto max-w-300">
          <div className="mb-10 text-center"><p className="font-bold uppercase tracking-[.14em] text-orange">Assessment technology</p><h2 className="mt-2 text-[clamp(30px,4vw,44px)] text-navy">Diagnostic Equipment</h2></div>
          <div className="grid grid-cols-4 gap-5 max-wide:grid-cols-2 max-narrow:grid-cols-1">{diagnostic.map((item, index) => <EquipmentCard key={item[0]} item={item} index={index} />)}</div>
        </div>
      </section>

      <section className="bg-cream px-[var(--page-gutter)] py-20 max-narrow:py-12">
        <div className="mx-auto max-w-300">
          <div className="mb-10 text-center"><p className="font-bold uppercase tracking-[.14em] text-orange">Precision in treatment</p><h2 className="mt-2 text-[clamp(30px,4vw,44px)] text-navy">Treatment Equipment</h2></div>
          <div className="grid grid-cols-3 gap-6 max-tablet:grid-cols-1">{treatment.map((item, index) => <EquipmentCard key={item[0]} item={item} index={index} />)}</div>
        </div>
      </section>

      <section className="bg-navy px-[var(--page-gutter)] py-20 text-white max-narrow:py-12">
        <div className="mx-auto grid max-w-300 grid-cols-[1.05fr_.95fr] items-center gap-14 max-tablet:grid-cols-1">
          <div><p className="font-bold uppercase tracking-[.14em] text-orange">Technology with a purpose</p><h2 className="mt-3 text-[clamp(32px,4vw,48px)] leading-[1.12]">Supporting Better Decisions at Every Step</h2><p className="mt-5 text-lg leading-[1.75] text-[#c7d4df]">From screening and diagnosis to surgery and follow-up, carefully selected systems help our teams collect reliable information and deliver consistent care.</p></div>
          <div className="grid grid-cols-2 gap-4">{[["30+", "Years of clinical experience"], ["90+", "Expert doctors"], ["24/7", "Emergency support"], ["10L+", "Patients cared for"]].map(([value, label]) => <div key={label} className="rounded-2xl border border-white/15 bg-white/7 p-6"><b className="text-3xl text-orange">{value}</b><p className="mt-2 text-sm text-[#cad6e0]">{label}</p></div>)}</div>
        </div>
      </section>

      <section className="bg-white px-[var(--page-gutter)] py-20 max-narrow:py-12"><div className="mx-auto max-w-300"><h2 className="text-center text-[clamp(30px,4vw,44px)] text-navy">Questions to Ask Your Doctor</h2><div className="mt-10 grid grid-cols-3 gap-5 max-tablet:grid-cols-1">{["Why is this test recommended for me?", "How will the result guide my treatment?", "Are there any preparations or aftercare steps?"].map((q, i) => <div key={q} className="rounded-2xl border border-[#dce4eb] bg-ice p-6"><span className="grid size-10 place-items-center rounded-full bg-orange font-bold text-white">{i + 1}</span><h3 className="mt-5 text-xl text-navy">{q}</h3></div>)}</div></div></section>
    </>
  );
}
