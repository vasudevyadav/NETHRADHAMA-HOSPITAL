import type { ReactNode } from "react";

export function Eyebrow({ children, className = "", dash = true }: { children: ReactNode; className?: string; dash?: boolean }) {
  return (
    <p className={`flex items-center gap-3 lg:mb-2 mb-2 text-orange text-base font-bold leading-normal tracking-[0.14em] uppercase ${className}`}>
      {dash && <span className="inline-block w-[38px] h-0.5 shrink-0 bg-current" />}
      {children}
    </p>
  );
}
