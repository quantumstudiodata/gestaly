"use client";

// Portada: texto a la izquierda; a la derecha la app real en una ventana con pestañas que cambian solas.

import { site } from "@/lib/site";
import { VisualVentana } from "./PortadaVisuales";

export const Flecha = () => (
  <span className="fl" aria-hidden="true">
    <svg
      viewBox="0 0 16 16"
      width="15"
      height="15"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  </span>
);

function Palabras({ texto, desde = 0, className = "" }: { texto: string; desde?: number; className?: string }) {
  return (
    <span className={className}>
      {texto.split(" ").map((w, i) => (
        <span key={i} className="palabra" data-r="blur" style={{ ["--d" as string]: `${desde + i * 70}ms` }}>
          {w}
          {" "}
        </span>
      ))}
    </span>
  );
}

export function Hero({ visual }: { visual?: React.ReactNode } = {}) {
  return (
    <div className="e-wrap grid items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-6">
      <div>
        <span className="chip" data-r style={{ ["--d" as string]: "0ms" }}>
          <span className="punto-vivo size-1.5 rounded-full bg-current" />
          Para barberías, estéticas, salones e independientes
        </span>
        <h1 className="mt-5 text-[2.7rem] font-semibold leading-[1.04] tracking-[-0.025em] sm:text-[3.8rem]">
          <Palabras texto="Agenda, cobra y cierra caja." desde={120} />
          <Palabras texto="Sin libreta." desde={460} className="text-[#6b7b8c]" />
        </h1>
        <p className="muted mt-5 max-w-[30rem] text-[17px] leading-relaxed" data-r style={{ ["--d" as string]: "650ms" }}>
          Tus clientes reservan solos desde tu enlace. Tú cobras en segundos, el sistema calcula las comisiones y al final del día
          haces el corte en 3 pasos.
        </p>
        <div className="mt-8 flex flex-wrap gap-3" data-r style={{ ["--d" as string]: "800ms" }}>
          <a href={site.signupUrl} className="bt iman brilla">
            Empezar {site.trialDays} días gratis <Flecha />
          </a>
          <a href="#sistema" className="bt sec iman">
            Ver el sistema <Flecha />
          </a>
        </div>
        <p className="faint mt-5 text-sm" data-r style={{ ["--d" as string]: "950ms" }}>
          Sin tarjeta. Cancela cuando quieras.
        </p>
      </div>

      {visual ?? <VisualVentana />}
    </div>
  );
}
