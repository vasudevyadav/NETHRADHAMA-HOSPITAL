"use client";

import { useEffect } from "react";

export function ScrollReveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main#top > section:not([data-scroll-story]), main#top > div"),
    );
    const directions = [
      "scroll-reveal-from-up",
      "scroll-reveal-from-left",
      "scroll-reveal-from-right",
      "scroll-reveal-from-down",
    ];
    const observed: HTMLElement[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          requestAnimationFrame(() => {
            element.classList.remove("scroll-reveal-pending");
            element.classList.add("scroll-reveal-visible");
          });
          observer.unobserve(element);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -22% 0px" },
    );

    for (const [index, element] of sections.entries()) {
      if (element.getBoundingClientRect().top <= window.innerHeight * 0.82) continue;
      element.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
      element.classList.add(
        "scroll-reveal",
        "scroll-reveal-pending",
        directions[index % directions.length],
      );
      observed.push(element);
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of observed) {
        element.classList.remove(
          "scroll-reveal",
          "scroll-reveal-pending",
          "scroll-reveal-visible",
          ...directions,
        );
        element.style.removeProperty("--reveal-delay");
      }
    };
  }, []);

  return null;
}
