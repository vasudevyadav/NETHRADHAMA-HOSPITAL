"use client";

import { useEffect, useRef } from "react";

// Iris fibres, generated once so server and client markup match.
const fibres = Array.from({ length: 72 }, (_, index) => {
  const angle = (index / 72) * Math.PI * 2;
  const inner = 30 + (index % 3) * 2;
  const outer = 58 + (index % 4) * 2;
  const round = (value: number) => Math.round(value * 100) / 100;
  return {
    x1: round(200 + Math.cos(angle) * inner),
    y1: round(250 + Math.sin(angle) * inner),
    x2: round(200 + Math.cos(angle) * outer),
    y2: round(250 + Math.sin(angle) * outer),
    light: index % 2 === 0,
  };
});

const ticks = Array.from({ length: 60 }, (_, index) => {
  const angle = (index / 60) * Math.PI * 2;
  const long = index % 5 === 0;
  const round = (value: number) => Math.round(value * 100) / 100;
  return {
    x1: round(200 + Math.cos(angle) * 172),
    y1: round(250 + Math.sin(angle) * 172),
    x2: round(200 + Math.cos(angle) * (long ? 182 : 177)),
    y2: round(250 + Math.sin(angle) * (long ? 182 : 177)),
    long,
  };
});

const EYE = "M62 250C114 168 158 134 200 134s86 34 138 116c-52 82-96 116-138 116S114 332 62 250Z";
const MAX_SHIFT = 26;

export function TechnologyEye() {
  const rootRef = useRef<HTMLDivElement>(null);
  const irisRef = useRef<SVGGElement>(null);
  const glintRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const section = root?.closest("section");
    if (!root || !section || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const render = () => {
      current.x += (target.x - current.x) * 0.12;
      current.y += (target.y - current.y) * 0.12;
      irisRef.current?.setAttribute("transform", `translate(${current.x.toFixed(2)} ${current.y.toFixed(2)})`);
      // The glint moves less than the iris, which reads as a curved, glossy surface.
      glintRef.current?.setAttribute("transform", `translate(${(current.x * 0.35).toFixed(2)} ${(current.y * 0.35).toFixed(2)})`);
      frame = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.05 ? requestAnimationFrame(render) : 0;
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      root.dataset.tracking = "true";
      const rect = root.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const distance = Math.hypot(dx, dy) || 1;
      const strength = Math.min(distance / (rect.width * 1.4), 1);
      target = { x: (dx / distance) * strength * MAX_SHIFT, y: (dy / distance) * strength * MAX_SHIFT * 0.72 };
      start();
    };
    const onLeave = () => {
      target = { x: 0, y: 0 };
      delete root.dataset.tracking;
      start();
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={rootRef} className="technology-eye group/eye absolute inset-0">
      <style>{`
        .technology-eye svg * { transform-box: view-box; }
        .technology-eye .eye-spin { transform-origin: 200px 250px; animation: eye-spin 48s linear infinite; }
        .technology-eye .eye-spin-reverse { transform-origin: 200px 250px; animation: eye-spin 70s linear infinite reverse; }
        .technology-eye:hover .eye-spin { animation-duration: 9s; }
        .technology-eye .eye-pupil { transform-origin: 200px 250px; transition: transform .7s cubic-bezier(.16,1,.3,1); }
        .technology-eye:hover .eye-pupil { transform: scale(1.28); }
        .technology-eye .eye-glow { transition: opacity .6s ease; opacity: .55; }
        .technology-eye:hover .eye-glow { opacity: 1; }
        .technology-eye .eye-lid { transform-origin: 200px 250px; animation: eye-blink 7s ease-in-out infinite; }
        .technology-eye .eye-idle { animation: eye-idle 9s ease-in-out infinite; }
        .technology-eye[data-tracking] .eye-idle { animation: none; }
        @media (hover: hover) and (pointer: fine) { .technology-eye .eye-idle { animation: none; } }
        @keyframes eye-spin { to { transform: rotate(360deg); } }
        @keyframes eye-blink { 0%, 94%, 100% { transform: scaleY(1); } 97% { transform: scaleY(.08); } }
        @keyframes eye-idle { 0%, 100% { transform: translate(0, 0); } 25% { transform: translate(-16px, -4px); } 55% { transform: translate(14px, 6px); } 75% { transform: translate(4px, -8px); } }
        @media (prefers-reduced-motion: reduce) {
          .technology-eye .eye-spin, .technology-eye .eye-spin-reverse, .technology-eye .eye-lid, .technology-eye .eye-idle { animation: none; }
          .technology-eye .eye-pupil { transition: none; }
        }
      `}</style>
      <svg viewBox="0 0 400 500" className="h-full w-full overflow-visible" role="img" aria-label="Illustration of an eye">
        <defs>
          <radialGradient id="tech-eye-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#c6ebf2" stopOpacity=".95" />
            <stop offset=".55" stopColor="#e3f5f8" stopOpacity=".6" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="tech-eye-iris" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#0b2550" />
            <stop offset=".42" stopColor="#1a5aa6" />
            <stop offset=".78" stopColor="#3aa0d8" />
            <stop offset=".94" stopColor="#2a6fb5" />
            <stop offset="1" stopColor="#14306b" />
          </radialGradient>
          <radialGradient id="tech-eye-sclera" cx="50%" cy="45%" r="60%">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset=".75" stopColor="#f1f6fb" />
            <stop offset="1" stopColor="#d9e4f0" />
          </radialGradient>
          <linearGradient id="tech-eye-lid-shadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#233981" stopOpacity=".28" />
            <stop offset=".35" stopColor="#233981" stopOpacity="0" />
          </linearGradient>
          <clipPath id="tech-eye-clip">
            <path d={EYE} />
          </clipPath>
        </defs>

        <circle className="eye-glow" cx="200" cy="250" r="195" fill="url(#tech-eye-glow)" />

        {/* biometry dial */}
        <g className="eye-spin-reverse" stroke="#233981">
          {ticks.map(({ long, ...line }, index) => (
            <line key={index} {...line} strokeOpacity={long ? 0.35 : 0.16} strokeWidth={long ? 1.6 : 1} />
          ))}
        </g>
        <g className="eye-spin" fill="none" strokeLinecap="round">
          <circle cx="200" cy="250" r="160" stroke="#d67437" strokeOpacity=".4" strokeWidth="1.5" strokeDasharray="1.5 9" />
          <path d="M200 90a160 160 0 0 1 138.6 80" stroke="#d67437" strokeWidth="3" />
          <path d="M200 410a160 160 0 0 1-138.6-80" stroke="#d67437" strokeWidth="3" />
          <circle cx="338.6" cy="170" r="5" fill="#d67437" stroke="#fff" strokeWidth="2" />
          <circle cx="61.4" cy="330" r="5" fill="#d67437" stroke="#fff" strokeWidth="2" />
        </g>
        <circle cx="200" cy="250" r="140" fill="none" stroke="#233981" strokeOpacity=".12" />

        {/* measurement crosshair */}
        <g stroke="#233981" strokeOpacity=".28" strokeWidth="1" strokeDasharray="3 5">
          <path d="M24 250h30M346 250h30M200 74v40M200 386v40" />
        </g>

        <g className="eye-lid">
          <path d={EYE} fill="url(#tech-eye-sclera)" />
          <g clipPath="url(#tech-eye-clip)">
            <g className="eye-idle">
              <g ref={irisRef}>
                <circle cx="200" cy="250" r="68" fill="url(#tech-eye-iris)" />
                <g strokeLinecap="round">
                  {fibres.map((fibre, index) => (
                    <line key={index} x1={fibre.x1} y1={fibre.y1} x2={fibre.x2} y2={fibre.y2} stroke={fibre.light ? "#a9e0f5" : "#0e3a78"} strokeOpacity={fibre.light ? 0.5 : 0.35} strokeWidth={fibre.light ? 1.2 : 1.6} />
                  ))}
                </g>
                <circle cx="200" cy="250" r="44" fill="none" stroke="#7cc8ec" strokeOpacity=".35" strokeWidth="2" />
                <circle cx="200" cy="250" r="67" fill="none" stroke="#0a1f47" strokeOpacity=".75" strokeWidth="4" />
                <circle className="eye-pupil" cx="200" cy="250" r="26" fill="#07152f" />
              </g>
              <g ref={glintRef}>
                <ellipse cx="224" cy="226" rx="12" ry="10" fill="#fff" fillOpacity=".95" />
                <circle cx="184" cy="270" r="4.5" fill="#fff" fillOpacity=".55" />
              </g>
            </g>
            <path d={EYE} fill="url(#tech-eye-lid-shadow)" />
          </g>
          <path d={EYE} fill="none" stroke="#233981" strokeWidth="5" strokeLinejoin="round" />
          <g stroke="#233981" strokeWidth="3.5" strokeLinecap="round">
            <path d="M98 199l-15-14M126 170l-10-19M160 148l-5-21M200 134v-22M240 148l5-21M274 170l10-19M302 199l15-14" />
          </g>
        </g>
        <path d="M80 214C128 150 166 120 200 120s72 30 120 94" fill="none" stroke="#233981" strokeOpacity=".3" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}
