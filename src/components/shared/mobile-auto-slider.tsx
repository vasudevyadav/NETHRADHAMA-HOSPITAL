"use client";

import { useEffect } from "react";

const MOBILE_QUERY = "(width < 620px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function MobileAutoSlider() {
  useEffect(() => {
    const mobile = window.matchMedia(MOBILE_QUERY);
    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);

    const timer = window.setInterval(() => {
      if (!mobile.matches || reducedMotion.matches || document.hidden) return;

      document.querySelectorAll<HTMLElement>("[data-auto-slide]").forEach((slider) => {
        const bounds = slider.getBoundingClientRect();
        const isVisible = bounds.bottom > 0 && bounds.top < window.innerHeight;
        if (!isVisible || slider.matches(":hover") || slider.matches(":focus-within")) return;
        if (slider.scrollWidth <= slider.clientWidth + 2) return;

        const gap = Number.parseFloat(getComputedStyle(slider).columnGap) || 0;
        const slide = Array.from(
          slider.querySelectorAll<HTMLElement>(":scope > *, :scope > * > *"),
        ).find((element) => element.offsetWidth > 0);
        const step = (slide?.offsetWidth || slider.clientWidth) + gap;
        const atEnd = slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 2;
        slider.scrollTo({ left: atEnd ? 0 : slider.scrollLeft + step, behavior: "smooth" });
      });
    }, 3500);

    return () => window.clearInterval(timer);
  }, []);

  return null;
}
