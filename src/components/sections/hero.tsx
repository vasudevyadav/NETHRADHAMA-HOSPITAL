import Image from "next/image";

export function Hero() {
  return (
    <section className="relative p-0" aria-labelledby="hero-title">
      <Image src="/Eye-care-hero.png" alt="Eye specialist explaining an examination to a patient and her family" width={5760} height={2700} priority sizes="100vw" className="block h-auto w-full" />
      <h1 id="hero-title" className="sr-only">Advanced Eye Care, Built Around Your Life.</h1>
      <a href="#locations" aria-label="Find a nearby hospital" className="absolute bottom-[20%] left-[8%] h-[8%] w-[19%] rounded-full focus-visible:outline focus-visible:outline-4 focus-visible:outline-orange max-narrow:bottom-[17%]" />
    </section>
  );
}
