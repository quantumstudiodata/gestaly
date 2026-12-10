"use client";

// Tres opciones de inicio para la propuesta H, con el estilo Espejo de la app.
// Las cifras son de ejemplo y lo dicen.

import { useEffect, useState } from "react";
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

function Botones({ centro = false }: { centro?: boolean }) {
  return (
    <div
      className={`mt-7 flex flex-wrap gap-3 ${centro ? "justify-center" : ""}`}
    >
      <a href={site.signupUrl} className="bt">
        Empezar {site.trialDays} días gratis <Flecha />
      </a>
      <a href="#precios" className="bt sec solo">
        Ver precios
      </a>
    </div>
  );
}

function useCuenta(meta: number, ms = 1400) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return setN(meta);
    let raf = 0;
    const t0 = performance.now();
    const paso = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      setN(Math.round(meta * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [meta, ms]);
  return n;
}

const EQUIPO = [
  { n: "Karla", v: 1240, s: 6, c: "#6b5a4a" },
  { n: "Luz", v: 980, s: 5, c: "#4f4a63" },
  { n: "Ana", v: 620, s: 3, c: "#4b6274" },
];
const peso = (n: number) => `$${n.toLocaleString("es-MX")}`;

/* 1. Como la pantalla de Inicio: saludo a la izquierda y la tarjeta "Hoy llevan" a la derecha. */
export function HeroInicio() {
  const total = useCuenta(2840);
  const pct = Math.round((total / 3500) * 100);
  return (
    <div className="e-wrap grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      <div>
        <span className="lab">Para barberías y salones</span>
        <h1 className="mt-4 text-[2.6rem] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-[3.6rem]">
          <span style={{ color: "#6b7b8c" }}>Tu negocio,</span> al día y en
          orden.
        </h1>
        <p className="muted mt-5 max-w-md text-[17px]">
          Agenda, cobro, corte de caja y reportes en una sola app. En la
          computadora o en el celular.
        </p>
        <Botones />
      </div>

      <div className="relative">
        <div
          className="glass p-6 sm:pb-12"
          style={{ boxShadow: "var(--e-pop), var(--e-hi)" }}
        >
          <div className="flex items-start justify-between">
            <span className="lab">Hoy llevan</span>
            <span className="lab">Datos de ejemplo</span>
          </div>
          <div className="mt-2 flex items-end justify-between gap-4">
            <p className="cifra text-[76px]">{peso(total)}</p>
            <p className="muted pb-2 text-right text-sm">
              <b className="text-[#13171c]">14</b> servicios
              <br />
              <b className="text-[#13171c]">$203</b> por cliente
            </p>
          </div>
          <div className="mt-3 flex justify-between text-sm">
            <span className="muted">Meta de hoy $3,500</span>
            <b>{pct}%</b>
          </div>
          <div
            className="mt-2 h-2 rounded-full"
            style={{ background: "rgba(19,23,28,.08)" }}
          >
            <div
              className="h-2 rounded-full"
              style={{
                width: `${pct}%`,
                background: "linear-gradient(90deg,#4b6274,#2b3138)",
              }}
            />
          </div>
          <div className="linea mt-5 pt-4">
            <span className="lab">Equipo hoy</span>
            <ul className="mt-3 grid gap-3">
              {EQUIPO.map((e) => (
                <li key={e.n} className="flex items-center gap-3 text-[14.5px]">
                  <span
                    className="grid size-7 place-items-center rounded-full text-[11px] font-semibold text-white"
                    style={{ background: e.c }}
                  >
                    {e.n[0]}
                  </span>
                  <span className="flex-1">{e.n}</span>
                  <span className="text-right">
                    <b>{peso(e.v)}</b>
                    <span className="faint block text-[11px]">
                      {e.s} servicios
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div
          className="glass absolute -bottom-5 -left-4 hidden items-center gap-3 px-4 py-3 sm:flex"
          style={{ borderRadius: 16 }}
        >
          <span className="grid size-8 place-items-center rounded-full bg-[#13171c] text-white">
            <svg
              viewBox="0 0 16 16"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M3 8.5 6.5 12 13 4.5" />
            </svg>
          </span>
          <span className="text-sm">
            <b>Corte de caja</b>
            <span className="faint block text-xs">Cuadró exacto</span>
          </span>
        </div>
      </div>
    </div>
  );
}

/* 2. Directo: una línea de texto y la pantalla real es la protagonista. */
export function HeroDirecto() {
  return (
    <div className="e-wrap">
      <div className="glass flex flex-col gap-5 p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="lab">Gestaly para barberías y salones</span>
          <h1 className="mt-3 max-w-2xl text-[2.3rem] font-semibold leading-[1.08] tracking-[-0.02em] sm:text-5xl">
            Agenda, cobra y cierra caja.{" "}
            <span style={{ color: "#6b7b8c" }}>Sin libreta.</span>
          </h1>
        </div>
        <div className="shrink-0">
          <p className="muted max-w-xs text-sm lg:text-right">
            Mira abajo la app real, pantalla por pantalla.
          </p>
          <div className="lg:flex lg:justify-end">
            <Botones />
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. Cifras: los cuatro módulos como las tarjetas de dato de la app. */
export function HeroModulos() {
  const items = [
    ["Agenda", "Citas por persona", "Tus clientes reservan sin crear cuenta"],
    ["Cobro", "3 toques", "Quién atendió, qué se hizo y cómo pagó"],
    [
      "Corte de caja",
      "Cuadra solo",
      "Te dice si falta o sobra antes de cerrar",
    ],
    ["Reportes", "Mes contra mes", "Lo vendido y lo que de verdad quedó"],
  ];
  return (
    <div className="e-wrap">
      <div className="text-center">
        <span className="lab">Para barberías y salones</span>
        <h1 className="mx-auto mt-4 max-w-3xl text-[2.6rem] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-[3.6rem]">
          La app que lleva tu barbería{" "}
          <span style={{ color: "#6b7b8c" }}>de la cita al corte.</span>
        </h1>
        <Botones centro />
      </div>
      <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {items.map(([a, b, c]) => (
          <div key={a} className="glass p-5">
            <span className="lab">{a}</span>
            <p className="cifra mt-2 text-[34px] uppercase">{b}</p>
            <p className="muted mt-2 text-[13.5px] leading-snug">{c}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
