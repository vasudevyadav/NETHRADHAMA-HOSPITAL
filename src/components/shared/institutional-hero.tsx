import Image from "next/image";
import Link from "next/link";

type InstitutionalHeroProps = {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  image: string;
  imageAlt: string;
  badge: string;
};

export function InstitutionalHero({
  eyebrow,
  title,
  accent,
  description,
  image,
  imageAlt,
  badge,
}: InstitutionalHeroProps) {
  return (
    <section className="relative min-h-[560px] overflow-hidden bg-navy text-white max-narrow:min-h-[520px]">
      <Image src={image} alt={imageAlt} fill priority className="object-cover object-center" sizes="100vw" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#062344f7_0%,#062344df_42%,#0623444d_75%,#0623441a_100%)] max-narrow:bg-[linear-gradient(180deg,#062344eb_0%,#062344bd_100%)]" />
      <div className="relative mx-auto flex min-h-[560px] max-w-320 items-center px-[var(--page-gutter)] py-20 max-narrow:min-h-[520px]">
        <div className="max-w-155">
          <p className="mb-4 flex items-center gap-3 text-sm font-bold uppercase tracking-[.16em] text-orange">
            <span className="h-0.5 w-10 bg-current" /> {eyebrow}
          </p>
          <h1 className="text-[clamp(40px,5.2vw,70px)] leading-[1.02] tracking-[-.035em]">
            {title} <span className="text-orange">{accent}</span>
          </h1>
          <p className="mt-6 max-w-140 text-[clamp(16px,1.5vw,19px)] leading-[1.7] text-[#d4e0e9]">{description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="#page-content" className="rounded-full bg-orange px-7 py-3.5 font-bold text-white transition-transform [@media(hover:hover)]:hover:-translate-y-0.5">
              Explore More →
            </Link>
            <Link href="/#appointment" className="rounded-full border border-white/50 bg-white/10 px-7 py-3.5 font-bold text-white backdrop-blur-sm transition-colors [@media(hover:hover)]:hover:bg-white [@media(hover:hover)]:hover:text-navy">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 right-[var(--page-gutter)] flex items-center gap-3 rounded-2xl border border-white/25 bg-navy/80 px-5 py-4 backdrop-blur-md max-narrow:hidden">
        <span className="grid size-11 place-items-center rounded-full bg-orange text-xl">✓</span>
        <span className="max-w-38 text-sm font-semibold leading-[1.35]">{badge}</span>
      </div>
    </section>
  );
}
