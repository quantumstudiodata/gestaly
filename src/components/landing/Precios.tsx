"use client";

// Tres maneras de presentar los mismos dos planes.

import { useState } from "react";
import { anualDe, detalle, incluye, planes2, type Periodo } from "@/lib/oferta";
import { mxn, site } from "@/lib/site";
import { useCuenta } from "./Efectos";
import { Flecha } from "./Hero";

const PERIODOS: { id: Periodo; t: string }[] = [
  { id: "mensual", t: "Mensual" },
  { id: "anual", t: "Anual" },
  { id: "vida", t: "De por vida" },
];

function precio(p: (typeof planes2)[number], per: Periodo) {
  if (per === "mensual") return { n: p.mensual, s: "al mes, más IVA" };
  if (per === "anual") return { n: anualDe(p.mensual), s: `al año, más IVA. Equivale a ${mxn(Math.round(anualDe(p.mensual) / 12))} al mes` };
  return { n: p.vida, s: "pago único, más IVA" };
}

function Periodos({ per, setPer, oscuro = false }: { per: Periodo; setPer: (p: Periodo) => void; oscuro?: boolean }) {
  return (
    <div className={`nav ${oscuro ? "" : "glass claro"} inline-flex`} style={oscuro ? { background: "rgba(255,255,255,.08)" } : undefined}>
      {PERIODOS.map((x) => (
        <button key={x.id} type="button" aria-pressed={per === x.id} onClick={() => setPer(x.id)}>
          {x.t}
          {x.id === "anual" && <span className="text-[11px] opacity-70">2 meses gratis</span>}
        </button>
      ))}
    </div>
  );
}

function Cifra({ n, className = "" }: { n: number; className?: string }) {
  const v = useCuenta(n, 500);
  return <span className={`cifra ${className}`}>{mxn(v)}</span>;
}

function Palomita() {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-[3px] shrink-0">
      <path d="M3.5 8.5l3 3 6-7" />
    </svg>
  );
}

function Incluye({ columnas = 2 }: { columnas?: number }) {
  return (
    <ul className={`grid gap-x-6 gap-y-2.5 ${columnas === 2 ? "sm:grid-cols-2" : ""}`}>
      {incluye.map((f, i) => (
        <li key={f} className="flex gap-2.5 text-[14px]" data-r style={{ ["--d" as string]: `${i * 40}ms` }}>
          <Palomita />
          {f}
        </li>
      ))}
    </ul>
  );
}

const nota = (per: Periodo) =>
  per === "vida"
    ? `Solo para los primeros ${site.foundersSpots} negocios. Sin mensualidades mientras Gestaly exista.`
    : "Cancela cuando quieras. Sin comisiones por cita ni por cliente nuevo.";

/* ---------- A. Un interruptor ---------- */

export function PreciosA() {
  const [equipo, setEquipo] = useState(true);
  const [per, setPer] = useState<Periodo>("mensual");
  const p = planes2[equipo ? 1 : 0];
  const pr = precio(p, per);
  return (
    <div className="glass luz overflow-hidden p-0" data-r="zoom">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="p-6 sm:p-9">
          <div className="nav glass claro inline-flex">
            {[
              [false, "Trabajo solo"],
              [true, "Tengo equipo"],
            ].map(([v, t]) => (
              <button key={String(v)} type="button" aria-pressed={equipo === v} onClick={() => setEquipo(v as boolean)}>
                {t as string}
              </button>
            ))}
          </div>
          <p className="lab mt-7">Plan {p.nombre}</p>
          <p className="mt-2 flex flex-wrap items-baseline gap-x-3">
            <Cifra n={pr.n} className="text-[76px] sm:text-[92px]" />
          </p>
          <p className="faint text-sm">{pr.s}</p>
          <p className="muted mt-3 text-[15px]">
            {p.personas}. {p.para}
          </p>
          <div className="mt-6">
            <Periodos per={per} setPer={setPer} />
          </div>
          <a href={site.signupUrl} className="bt grande iman brilla mt-7">
            Probar {site.trialDays} días gratis <Flecha />
          </a>
          <p className="faint mt-3 text-[13px]">{nota(per)}</p>
        </div>
        <div className="border-t border-white/70 bg-white/35 p-6 sm:p-9 lg:border-l lg:border-t-0">
          <p className="lab">Todo incluido, en los dos planes</p>
          <div className="mt-5">
            <Incluye columnas={1} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- B. Dos tarjetas y fundadores ---------- */

export function PreciosB() {
  const [per, setPer] = useState<Periodo>("mensual");
  return (
    <div>
      <div className="flex justify-center" data-r>
        <Periodos per={per} setPer={setPer} />
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {planes2.map((p, i) => {
          const pr = precio(p, per);
          const os = p.id === "negocio";
          return (
            <div key={p.id} className={`tilt luz flex flex-col p-6 sm:p-8 ${os ? "oscuro" : "glass"}`} data-r={i ? "der" : "izq"}>
              <div className="flex items-center justify-between gap-3">
                <span className="lab">Plan {p.nombre}</span>
                <span className={`rounded-full px-3 py-1 text-[12px] font-semibold ${os ? "bg-white/12 text-white" : "chip"}`}>{p.personas}</span>
              </div>
              <Cifra n={pr.n} className="mt-5 block text-[72px]" />
              <span className={`text-sm ${os ? "text-white/55" : "faint"}`}>{pr.s}</span>
              <p className={`mt-3 text-[15px] ${os ? "text-white/75" : "muted"}`}>{p.para}</p>
              <a href={site.signupUrl} className={`bt grande iman mt-6 ${os ? "sec brilla" : ""}`}>
                Probar {site.trialDays} días gratis <Flecha />
              </a>
              <div className={`mt-7 border-t pt-6 ${os ? "border-white/10" : "border-black/[0.07]"}`}>
                {detalle[p.id].previo && <p className="text-[14.5px] font-semibold">{detalle[p.id].previo}</p>}
                {detalle[p.id].grupos.map((g, k) => (
                  <div key={g.t} className={k === 0 && !detalle[p.id].previo ? "" : "mt-5"}>
                    <p className="lab">{g.t}</p>
                    <ul className={`mt-2.5 grid gap-2 ${os ? "text-white/85" : ""}`}>
                      {g.items.map((f) => (
                        <li key={f} className="flex gap-2.5 text-[14px]">
                          <Palomita />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <p className="faint mt-5 text-center text-[13px]">{nota(per)}</p>
    </div>
  );
}

/* ---------- C. Una sola tarjeta que crece con tu equipo ---------- */

export function PreciosC() {
  const [n, setN] = useState(3);
  const [per, setPer] = useState<Periodo>("mensual");
  const p = planes2[n <= 1 ? 0 : 1];
  const pr = precio(p, per);
  return (
    <div className="oscuro luz overflow-hidden p-6 sm:p-10" data-r="zoom">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="lab">¿Cuántas personas trabajan contigo?</p>
          <div className="mt-4 flex items-center gap-4">
            <input
              type="range"
              min={1}
              max={15}
              value={n}
              onChange={(e) => setN(+e.target.value)}
              aria-label="Personas en tu negocio"
              className="h-2 flex-1 cursor-pointer" style={{ accentColor: "#fff" }}
            />
            <span className="cifra w-16 text-right text-[44px]">{n === 15 ? "15+" : n}</span>
          </div>
          <p className="mt-2 text-[13.5px] text-white/60">{n <= 1 ? "Trabajas por tu cuenta." : "Agrega a todo tu equipo sin pagar más."}</p>
          <div className="mt-6">
            <Periodos per={per} setPer={setPer} oscuro />
          </div>
        </div>
        <div>
          <p className="lab">Plan {p.nombre}</p>
          <Cifra n={pr.n} className="mt-2 block text-[84px] sm:text-[100px]" />
          <p className="text-sm text-white/55">{pr.s}</p>
          <a href={site.signupUrl} className="bt grande sec iman brilla mt-6">
            Probar {site.trialDays} días gratis <Flecha />
          </a>
          <p className="mt-3 text-[13px] text-white/55">{nota(per)}</p>
        </div>
      </div>
      <div className="mt-8 border-t border-white/10 pt-6">
        <p className="lab">Todo incluido</p>
        <ul className="mt-4 grid gap-x-6 gap-y-2.5 text-white/85 sm:grid-cols-2">
          {incluye.map((f) => (
            <li key={f} className="flex gap-2.5 text-[14px]">
              <Palomita />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
