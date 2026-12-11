"use client";

// Propuestas para el lado derecho de la portada. Todas usan pantallas reales de la app.

import { useEffect, useState } from "react";

function Cel({ src, alt, className = "", style }: { src: string; alt: string; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`glass p-[7px] ${className}`} style={{ borderRadius: 34, boxShadow: "var(--e-pop), var(--e-hi)", ...style }}>
      <div className="pantalla overflow-hidden" style={{ borderRadius: 28, aspectRatio: "390 / 844" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} width={390} height={844} className="block h-full w-full object-cover object-top" />
      </div>
    </div>
  );
}

/* A. Abanico de tres celulares */
export function VisualAbanico() {
  const cels = [
    { src: "/app/m-reserva1.webp", t: "Tu cliente reserva", c: "-translate-x-[58%] rotate-[-9deg] group-hover:-translate-x-[72%] group-hover:rotate-[-12deg]" },
    { src: "/app/m-cobro.webp", t: "Cobras", c: "translate-x-[58%] rotate-[9deg] group-hover:translate-x-[72%] group-hover:rotate-[12deg]" },
    { src: "/app/m-agenda.webp", t: "Tu agenda", c: "z-10 -translate-y-[4%] group-hover:-translate-y-[7%]" },
  ];
  return (
    <div className="group relative mx-auto h-[470px] w-full max-w-[620px] sm:h-[580px]" data-r="zoom" style={{ ["--d" as string]: "200ms" }}>
      {cels.map((x) => (
        <div key={x.src} className={`absolute left-1/2 top-[6%] -ml-[110px] w-[220px] transition-transform duration-700 sm:-ml-[130px] sm:w-[260px] ${x.c}`}>
          <Cel src={x.src} alt={`${x.t}, pantalla real`} />
        </div>
      ))}
    </div>
  );
}

/* B. Una ventana grande con pestañas que cambian solas */
const PESTANAS = [
  { t: "Inicio", src: "/app/d-inicio.webp", m: "/app/m-inicio.webp" },
  { t: "Agenda", src: "/app/d-agenda.webp", m: "/app/m-agenda.webp" },
  { t: "Cobro", src: "/app/d-cobro.webp", m: "/app/m-cobro.webp" },
  { t: "Reportes", src: "/app/d-analitica.webp", m: "/app/m-analitica.webp" },
];

export function VisualVentana() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % PESTANAS.length), 3600);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="mx-auto w-full max-w-[680px]" data-r="zoom" style={{ ["--d" as string]: "200ms" }}>
      <div className="glass p-2" style={{ boxShadow: "var(--e-pop), var(--e-hi)" }}>
        <div className="flex items-center gap-1 overflow-x-auto px-1 pb-2 pt-1" style={{ scrollbarWidth: "none" }}>
          {PESTANAS.map((p, k) => (
            <button
              key={p.t}
              type="button"
              onClick={() => setI(k)}
              className={`relative shrink-0 overflow-hidden rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${k === i ? "bg-[#13171c] text-white" : "text-[#56616c] hover:bg-black/5"}`}
            >
              {p.t}
              {k === i && <span key={i} className="carga absolute bottom-0 left-0 h-[2px] bg-white/60" />}
            </button>
          ))}
          <span className="faint ml-auto hidden pr-2 text-[11px] sm:block">gestally.com</span>
        </div>
        <div className="pantalla relative h-[420px] overflow-hidden rounded-[12px] sm:h-[440px]">
          {PESTANAS.map((p, k) => (
            <picture key={p.src}>
              <source media="(max-width: 639px)" srcSet={p.m} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.src}
                alt={k === i ? `${p.t}, pantalla real` : ""}
                width={1600}
                height={1600}
                className={`cel-img absolute inset-0 block h-full w-full object-cover object-top ${k === i ? "ver" : ""}`}
              />
            </picture>
          ))}
        </div>
      </div>
    </div>
  );
}

/* C. Del cliente a tu agenda */
export function VisualFlujo() {
  return (
    <div className="relative mx-auto grid h-[470px] w-full max-w-[600px] grid-cols-2 items-start gap-5 sm:h-[580px] sm:gap-8">
      <div data-r="izq" style={{ ["--d" as string]: "200ms" }}>
        <p className="lab mb-3">1. Tu cliente reserva</p>
        <Cel src="/app/m-reserva4.webp" alt="Página de reservas, elegir día" className="flota" />
      </div>
      <div className="mt-24 sm:mt-28" data-r="der" style={{ ["--d" as string]: "500ms" }}>
        <p className="lab mb-3">2. Aparece en tu agenda</p>
        <Cel src="/app/m-agenda.webp" alt="Agenda del equipo" className="flota" style={{ animationDelay: "-2.5s" }} />
      </div>
      <svg className="pointer-events-none absolute left-[38%] top-[30%] hidden w-[24%] sm:block" viewBox="0 0 100 60" fill="none" aria-hidden="true">
        <path d="M2 8 C 40 8, 60 52, 98 52" stroke="#4b6274" strokeWidth="1.6" strokeDasharray="4 5" className="trazo" />
        <circle r="3.5" fill="#13171c">
          <animateMotion dur="2.4s" repeatCount="indefinite" path="M2 8 C 40 8, 60 52, 98 52" />
        </circle>
      </svg>
    </div>
  );
}

/* D. Columnas de pantallas reales que suben y bajan */
const COL1 = ["/app/f-meta.webp", "/app/m-reserva1.webp", "/app/f-corte.webp", "/app/m-cobro.webp"];
const COL2 = ["/app/f-ganancia.webp", "/app/m-agenda.webp", "/app/f-ideas.webp", "/app/f-libreta.webp"];

function Columna({ imgs, clase }: { imgs: string[]; clase: string }) {
  return (
    <div className="h-full min-h-0 overflow-hidden">
      <div className={`${clase} grid gap-4`}>
        {[...imgs, ...imgs].map((src, k) => (
          <div key={k} className="glass overflow-hidden p-1.5" style={{ borderRadius: 24 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={k < imgs.length ? "Pantalla real de la app" : ""} width={780} height={1000} className="pantalla block h-auto w-full rounded-[18px]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function VisualColumnas() {
  return (
    <div
      className="mx-auto grid h-[470px] w-full max-w-[600px] grid-cols-2 grid-rows-[100%] gap-4 sm:h-[580px]"
      data-r="zoom"
      style={{ ["--d" as string]: "200ms", maskImage: "linear-gradient(transparent, #000 12%, #000 88%, transparent)", WebkitMaskImage: "linear-gradient(transparent, #000 12%, #000 88%, transparent)" }}
    >
      <Columna imgs={COL1} clase="sube" />
      <Columna imgs={COL2} clase="baja" />
    </div>
  );
}
