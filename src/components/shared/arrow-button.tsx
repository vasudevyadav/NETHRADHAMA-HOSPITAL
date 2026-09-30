import type { ReactNode } from "react";

export const arrowButtonClass = (light = false, compact = false) =>
  `inline-flex items-center justify-center gap-3 rounded-full font-bold text-white [text-shadow:none] transition-[background-color,transform] duration-200 active:translate-y-px motion-reduce:transition-none ${compact ? "px-4 py-2.5 text-sm" : "px-[26px] py-[15px] text-[15px]"} ${light
    ? "bg-navy [@media(hover:hover)]:hover:bg-[#164769]"
    : "bg-orange [@media(hover:hover)]:hover:bg-[#d95300] [@media(hover:hover)]:hover:-translate-y-0.5"}`;

export function ArrowButton({ children, light = false, compact = false, href = "#appointment", className = "" }: { children: ReactNode; light?: boolean; compact?: boolean; href?: string; className?: string }) {
  return <a href={href} className={`${arrowButtonClass(light, compact)} ${className}`}>{children}<b className="text-[22px] leading-none font-normal">→</b></a>;
}
