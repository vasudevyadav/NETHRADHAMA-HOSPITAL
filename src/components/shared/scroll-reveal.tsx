"use client";

import { useEffect } from "react";

export function ScrollReveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const main = document.querySelector<HTMLElement>("main#top");
    if (!main) return;

    const sections = Array.from(main.querySelectorAll<HTMLElement>(":scope > section:not([data-scroll-story]), :scope > div"));
    const observed: HTMLElement[] = [];

    const hero = sections[0];
    const heroItems = hero
      ? Array.from(hero.querySelectorAll<HTMLElement>("h1, h1 + p, p:first-of-type, a, button"))
      : [];
    hero?.classList.add("motion-hero");
    heroItems.forEach((item, index) => {
      item.classList.add("motion-hero-item");
      if (item.tagName === "H1") item.classList.add("motion-hero-title");
      else if (item.tagName === "P" && index === 0) item.classList.add("motion-hero-eyebrow");
      item.style.setProperty("--motion-index", String(index));
    });
    requestAnimationFrame(() => hero?.classList.add("motion-hero-ready"));

    const cards = Array.from(main.querySelectorAll<HTMLElement>("article"));
    cards.forEach((card) => card.classList.add("motion-card"));

    const ctas = Array.from(
      main.querySelectorAll<HTMLElement>('a[class*="rounded-full"], button[class*="rounded-full"]'),
    );
    ctas.forEach((cta) => cta.classList.add("motion-cta"));

    const revealItems: HTMLElement[] = [];
    for (const section of sections.slice(1)) {
      const candidates = Array.from(
        section.querySelectorAll<HTMLElement>(
          'h2, h3, article, li, p, img, [class*="grid"] > a, [class*="grid"] > div',
        ),
      );

      const items = candidates.filter((item, index, all) => {
        if (all.indexOf(item) !== index) return false;
        if (item.closest("[data-no-scroll-reveal]") || getComputedStyle(item).display === "contents") return false;
        const article = item.closest("article");
        if (article && article !== item) return false;
        const cardParent = item.parentElement?.closest<HTMLElement>("article");
        return !cardParent || cardParent === item;
      });

      items.slice(0, 60).forEach((item, index) => {
        item.classList.add("motion-reveal-item");
        if (item.tagName === "H2" || item.tagName === "H3") item.classList.add("motion-heading-reveal");
        else if (item.tagName === "IMG") item.classList.add("motion-image-reveal");
        else if (item.tagName === "ARTICLE" || item.tagName === "A" || item.matches('[class*="grid"] > div')) {
          item.classList.add("motion-card-reveal");
        } else item.classList.add("motion-copy-reveal");
        item.style.setProperty("--motion-delay", `${Math.min(index % 8, 7) * 75}ms`);
        revealItems.push(item);
      });
    }

    // Images start fully clipped (clip-path), and Chrome reports a fully clipped
    // target as never intersecting, so watch the image's wrapper instead.
    const revealTargets = new Map<Element, HTMLElement>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = revealTargets.get(entry.target) ?? (entry.target as HTMLElement);
          requestAnimationFrame(() => {
            element.classList.add("motion-visible");
          });
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -7% 0px" },
    );

    for (const element of revealItems) {
      if (element.getBoundingClientRect().top <= window.innerHeight * 0.92) {
        element.classList.add("motion-visible");
        continue;
      }
      const target = element.tagName === "IMG" && element.parentElement ? element.parentElement : element;
      revealTargets.set(target, element);
      observed.push(element);
      observer.observe(target);
    }

    const heroImage = hero?.querySelector<HTMLElement>("img");
    let frame = 0;
    const updateHero = () => {
      frame = 0;
      if (!heroImage || window.innerWidth < 900) return;
      const progress = Math.min(window.scrollY / Math.max(hero?.offsetHeight ?? 1, 1), 1);
      heroImage.style.setProperty("--hero-shift", `${progress * 24}px`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateHero);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
      hero?.classList.remove("motion-hero", "motion-hero-ready");
      heroImage?.style.removeProperty("--hero-shift");
      for (const item of heroItems) {
        item.classList.remove("motion-hero-item", "motion-hero-title", "motion-hero-eyebrow");
        item.style.removeProperty("--motion-index");
      }
      for (const card of cards) card.classList.remove("motion-card");
      for (const cta of ctas) cta.classList.remove("motion-cta");
      for (const element of revealItems) {
        element.classList.remove(
          "motion-reveal-item",
          "motion-visible",
          "motion-heading-reveal",
          "motion-image-reveal",
          "motion-card-reveal",
          "motion-copy-reveal",
        );
        element.style.removeProperty("--motion-delay");
      }
    };
  }, []);

  return null;
}
