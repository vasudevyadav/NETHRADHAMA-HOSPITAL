import Image from "next/image";
import Link from "next/link";
import type { MarketingPage as MarketingPageData } from "@/data/marketing-pages";
import { Header } from "@/components/sections/header";
import { Footer } from "@/components/sections/footer";
import { HomeInteractions } from "@/components/shared/interaction-provider";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

const container = "mx-auto w-[min(1180px,calc(100%-2rem))]";

export function MarketingPage({ page }: { page: MarketingPageData }) {
  return (
    <HomeInteractions>
      <ScrollReveal />
      <Header />
      <main className="overflow-hidden">
        <section className="bg-[radial-gradient(circle_at_85%_20%,#dcecf5_0,transparent_36%),linear-gradient(135deg,#f7fafc,#eef3f7)] py-14 md:py-20">
          <div className={`${container} grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr]`}>
            <div data-reveal>
              <nav aria-label="Breadcrumb" className="mb-8 flex gap-2 text-sm text-slate-500"><Link href="/">Home</Link><span>/</span><span>{page.eyebrow}</span></nav>
              <p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-orange">{page.eyebrow}</p>
              <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] text-navy md:text-6xl">{page.title}<br /><span className="text-orange">{page.accent}</span></h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">{page.description}</p>
              <div className="mt-8 flex flex-wrap gap-3"><Link href="/#appointment" className="rounded-full bg-orange px-6 py-3 font-bold text-white transition-transform hover:-translate-y-0.5">Book an appointment</Link><a href="tel:08026088000" className="rounded-full border border-navy px-6 py-3 font-bold text-navy">Call 080 2608 8000</a></div>
            </div>
            <div data-reveal className="relative min-h-80 overflow-hidden rounded-[2rem] shadow-[0_24px_70px_#00244325] md:min-h-110"><Image src={page.image} alt={page.imageAlt} fill priority sizes="(max-width:1024px) 100vw, 48vw" className="object-cover transition-transform duration-700 hover:scale-[1.03]" /></div>
          </div>
        </section>
        <section className="py-16 md:py-24"><div className={container}><div className="grid gap-5 md:grid-cols-3">{page.highlights.map((item, index) => <article data-reveal key={item.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_10px_35px_#0024430d]"><span className="text-sm font-bold text-orange">0{index + 1}</span><h2 className="mt-5 text-2xl font-bold text-navy">{item.title}</h2><p className="mt-3 leading-7 text-slate-600">{item.description}</p></article>)}</div></div></section>
        <section className="bg-[#f3f6f8] py-16 md:py-24"><div className={container}><div data-reveal className="mb-10 max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-orange">Your next step</p><h2 className="mt-3 text-3xl font-bold text-navy md:text-5xl">A simple, supported journey.</h2></div><ol className="grid gap-5 md:grid-cols-3">{page.steps.map((step, index) => <li data-reveal key={step.title} className="rounded-3xl bg-navy p-7 text-white"><span className="grid h-11 w-11 place-items-center rounded-full bg-orange font-bold">{index + 1}</span><h3 className="mt-6 text-xl font-bold">{step.title}</h3><p className="mt-3 leading-7 text-slate-300">{step.description}</p></li>)}</ol></div></section>
        <section className="py-16"><div className={`${container} flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-orange p-8 text-white md:flex-row md:items-center md:p-12`}><div><p className="text-sm font-bold uppercase tracking-[.18em]">We are here to help</p><h2 className="mt-2 text-3xl font-bold">Plan your visit with confidence.</h2></div><Link href="/contact-us" className="rounded-full bg-white px-6 py-3 font-bold text-navy">Contact us →</Link></div></section>
      </main>
      <Footer />
    </HomeInteractions>
  );
}
