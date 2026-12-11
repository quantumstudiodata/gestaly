"use client";

// Portada: texto a la izquierda; a la derecha la app real en computadora y en celular, con movimiento.

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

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

const CEL = [
  { src: "/app/m-reserva1.webp", t: "Tu página de reservas" },
  { src: "/app/m-agenda.webp", t: "Agenda del equipo" },
  { src: "/app/m-cobro.webp", t: "Cobro en segundos" },
  { src: "/app/m-analitica.webp", t: "Cómo va el mes" },
];

const AVISOS = [
  { t: "Nueva cita reservada", s: "Hoy 16:30, Corte y barba", pos: "right-[2%] bottom-[16%] sm:right-[-2%] sm:bottom-[20%]", d: 900 },
  { t: "Aviso listo para WhatsApp", s: "Recordatorio de mañana", pos: "right-[-3%] top-[2%]", d: 1300 },
  { t: "Corte de caja cerrado", s: "Sin faltantes", pos: "left-[40%] bottom-[2%]", d: 1700 },
];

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
  const [i, setI] = useState(0);
  const escena = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % CEL.length), 3200);
    return () => clearInterval(t);
  }, []);

  // Movimiento con el cursor, el dedo o el scroll
  useEffect(() => {
    const el = escena.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fijar = (x: number, y: number) => {
      el.style.setProperty("--px", x.toFixed(3));
      el.style.setProperty("--py", y.toFixed(3));
    };
    const mover = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      fijar(
        Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2)),
        Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2)),
      );
    };
    const tactil = window.matchMedia("(hover: none)").matches;
    const alScroll = () => {
      const r = el.getBoundingClientRect();
      const k = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight));
      fijar(k * 0.6, k);
    };
    if (tactil) {
      alScroll();
      window.addEventListener("scroll", alScroll, { passive: true });
    } else window.addEventListener("pointermove", mover, { passive: true });
    return () => {
      window.removeEventListener("scroll", alScroll);
      window.removeEventListener("pointermove", mover);
    };
  }, []);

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

      {visual ?? (
      <div ref={escena} className="escena relative mx-auto h-[440px] w-full max-w-[620px] sm:h-[540px]">
        {/* Computadora */}
        <div className="capa absolute right-0 top-[12%] w-[90%] sm:top-[10%]" style={{ ["--k" as string]: "-8px" }}>
          <div data-r="zoom" style={{ ["--d" as string]: "200ms" }}>
            <div className="compu glass p-2" style={{ boxShadow: "var(--e-pop), var(--e-hi)" }}>
              <div className="flex items-center gap-1.5 px-2 pb-2 pt-1">
                <span className="size-2 rounded-full bg-[#c9d1d8]" />
                <span className="size-2 rounded-full bg-[#c9d1d8]" />
                <span className="size-2 rounded-full bg-[#c9d1d8]" />
                <span className="faint ml-3 text-[11px]">gestally.com</span>
              </div>
              <div className="pantalla relative h-[230px] overflow-hidden rounded-[12px] sm:h-[330px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/app/d-inicio.webp"
                  alt="Inicio de la app en la computadora"
                  width={1600}
                  height={2143}
                  className="recorre block h-auto w-full [--fin:calc(-100%+230px)] sm:[--fin:calc(-100%+330px)]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Celular */}
        <div className="capa absolute bottom-0 left-0 w-[44%] max-w-[210px] sm:w-[38%]" style={{ ["--k" as string]: "16px" }}>
          <div data-r="izq" style={{ ["--d" as string]: "500ms" }}>
            <div className="flota" style={{ animationDelay: "-2s" }}>
              <div className="glass p-[7px]" style={{ borderRadius: 34, boxShadow: "var(--e-pop), var(--e-hi)" }}>
                <div className="pantalla relative overflow-hidden" style={{ borderRadius: 28, aspectRatio: "390 / 844" }}>
                  {CEL.map((c, k) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={c.src}
                      src={c.src}
                      alt={k === i ? `${c.t} en el celular` : ""}
                      width={390}
                      height={844}
                      className={`cel-img block h-full w-full object-cover object-top ${k === i ? "ver" : ""}`}
                    />
                  ))}
                </div>
              </div>
              <p key={i} className="lab entra mt-3 text-center">{CEL[i].t}</p>
              <div className="mt-2 flex items-center justify-center gap-1.5">
                {CEL.map((c, k) => (
                  <button
                    key={c.src}
                    type="button"
                    aria-label={c.t}
                    onClick={() => setI(k)}
                    className="h-1.5 rounded-full transition-all duration-500"
                    style={{ width: k === i ? 22 : 6, background: k === i ? "#13171c" : "#b4bec8" }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Avisos */}
        {AVISOS.map((a, k) => (
          <div key={a.t} className={`capa absolute ${a.pos} ${k === 0 ? "" : "hidden sm:block"}`} style={{ ["--k" as string]: `${20 + k * 6}px` }}>
            <div data-r="zoom" style={{ ["--d" as string]: `${a.d}ms` }}>
              <div className="glass flota flex items-center gap-3 py-2.5 pl-2.5 pr-4" style={{ borderRadius: 16, animationDelay: `${-k * 1.7}s` }}>
                <span className="grid size-8 place-items-center rounded-full bg-[#13171c] text-white">
                  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3.5 8.5l3 3 6-7" />
                  </svg>
                </span>
                <span>
                  <b className="block text-[13px] leading-tight">{a.t}</b>
                  <span className="faint text-[12px]">{a.s}</span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      )}
    </div>
  );
}
