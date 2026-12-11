"use client";

// Tres maneras de presentar los mismos dos planes, y un comparador contra otras marcas.

import { useState } from "react";
import { anualDe, competencia, incluye, planes2, precioGestaly, type Periodo } from "@/lib/oferta";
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
            </div>
          );
        })}
      </div>
      <div className="glass luz mt-4 p-6 sm:p-8" data-r>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <p className="lab">Todo incluido en los dos. Solo cambia cuántas personas lo usan</p>
          <p className="faint text-[13px]">{nota(per)}</p>
        </div>
        <div className="mt-5">
          <Incluye />
        </div>
      </div>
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

/* ---------- Comparador ---------- */

export function Comparador() {
  const [n, setN] = useState(4);
  const g = precioGestaly(n);
  const filas = competencia.marcas.map((m) => ({ ...m, v: m.precio(n) }));
  const maxMxn = Math.max(g, ...filas.filter((f) => f.moneda === "MXN").map((f) => f.v));
  return (
    <div className="glass p-6 sm:p-8" data-r>
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="lab">Compara con lo que ya existe</span>
          <p className="titulo mt-2">
            Con {n} {n === 1 ? "persona" : "personas"} pagas {mxn(g)} al mes.
          </p>
        </div>
        <label className="flex items-center gap-3 md:w-[300px]">
          <span className="muted shrink-0 text-[13px]">Personas</span>
          <input type="range" min={1} max={12} value={n} onChange={(e) => setN(+e.target.value)} className="h-2 flex-1 cursor-pointer" style={{ accentColor: "#13171c" }} />
          <span className="cifra w-8 text-right text-[26px]">{n}</span>
        </label>
      </div>

      <div className="mt-6 grid gap-3">
        <Barra nombre="Gestaly" valor={mxn(g)} k={g / maxMxn} fuerte nota="Todo incluido. Equipo sin límite." />
        {filas.map((f) =>
          f.moneda === "MXN" ? (
            <Barra key={f.nombre} nombre={f.nombre} valor={`${f.desde ? "desde " : ""}${mxn(f.v)}`} k={f.v / maxMxn} nota={f.nota} />
          ) : (
            <Barra key={f.nombre} nombre={f.nombre} valor={`US$${f.v.toFixed(2)}`} k={null} nota={f.nota} />
          ),
        )}
      </div>
      <p className="faint mt-5 text-[12px]">
        Precios mensuales publicados en sus páginas al {competencia.fecha}, antes de impuestos. Pueden cambiar. Fuentes:{" "}
        {competencia.fuentes.map((f, i) => (
          <span key={f.url}>
            <a href={f.url} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2">
              {f.nombre}
            </a>
            {i < competencia.fuentes.length - 1 ? ", " : "."}
          </span>
        ))}
      </p>
    </div>
  );
}

function Barra({ nombre, valor, k, nota, fuerte = false }: { nombre: string; valor: string; k: number | null; nota: string; fuerte?: boolean }) {
  return (
    <div className={`rounded-2xl p-3 sm:p-4 ${fuerte ? "bg-white shadow-md" : "bg-white/40"}`}>
      <div className="flex items-baseline justify-between gap-3">
        <b className="text-[15px]">{nombre}</b>
        <span className={`cifra text-[24px] ${fuerte ? "" : "text-[#56616c]"}`}>{valor}</span>
      </div>
      {k !== null && (
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#13171c]/[0.06]">
          <div className="h-full rounded-full transition-[width] duration-700 ease-out" style={{ width: `${Math.max(6, k * 100)}%`, background: fuerte ? "#13171c" : "#9aa6b1" }} />
        </div>
      )}
      <p className="faint mt-1.5 text-[12.5px]">{nota}</p>
    </div>
  );
}
