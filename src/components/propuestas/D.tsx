"use client";

// Propuesta D: Bloque. Estilo suizo: retícula visible, el logotipo gigante,
// números enormes, una cinta de actividad en vivo y precios en tabla.

import Link from "next/link";
import { useEffect, useState } from "react";
import { mxn, plans, site, sizes, type Size } from "@/lib/site";
import { Logotipo } from "../brand";
import { CorteMock } from "./mocks";

const events = [
  ["10:02", "Cita reservada en línea", "Corte y barba con Luis"],
  ["10:15", "Cobro registrado", "$250 con tarjeta, folio CRB-001201"],
  ["10:31", "Pago en línea", "Cita de las 13:00 pagada"],
  ["11:04", "Gasto de la caja", "$180 de insumos"],
  ["11:20", "Cobro registrado", "$451 con propina de $41"],
  ["12:45", "Aviso listo", "Recordatorio para mañana 10:00"],
  ["20:10", "Corte cerrado", "C-000013, cuadra exacto"],
];

function Ticker() {
  const row = [...events, ...events];
  return (
    <div className="overflow-hidden border-y border-ink bg-ink py-3 text-white">
      <ul className="flex w-max animate-marquee gap-10 whitespace-nowrap font-mono text-sm">
        {row.map(([t, a, b], i) => (
          <li
            key={i}
            className="flex items-center gap-3"
            aria-hidden={i >= events.length}
          >
            <span className="text-accent">{t}</span>
            <span className="font-semibold">{a}</span>
            <span className="text-white/50">{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Clock() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const f = () =>
      setNow(
        new Intl.DateTimeFormat("es-MX", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    f();
    const id = setInterval(f, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{now}</span>;
}

const big = [
  {
    n: "0%",
    l: "Comisión por cita",
    d: "Pagas tu plan. Las reservas y los clientes nuevos no te cuestan extra.",
  },
  {
    n: "3",
    l: "Pasos para cerrar caja",
    d: "Repartir, contar y cerrar. Te dice si cuadra antes de cerrar.",
  },
  {
    n: "5",
    l: "Formas de pagar al equipo",
    d: "Porcentaje, fijo por servicio, renta de silla, sueldo o sueldo más porcentaje.",
  },
  {
    n: "∞",
    l: "Historial que no se borra",
    d: "Las ventas se cancelan con motivo y los cortes se corrigen con ajustes.",
  },
];

export default function PropuestaD() {
  const [size, setSize] = useState<Size>("equipo");
  return (
    <div className="bg-white font-[family-name:var(--font-grotesk)] text-ink">
      <header className="border-b border-ink">
        <div className="grid grid-cols-2 md:grid-cols-4">
          <div className="border-r border-ink px-5 py-4">
            <Logotipo className="h-4 w-auto" />
          </div>
          <div className="hidden border-r border-ink px-5 py-4 font-mono text-xs uppercase tracking-widest md:block">
            Agenda, cobro, caja
          </div>
          <div className="hidden border-r border-ink px-5 py-4 font-mono text-xs uppercase tracking-widest md:block">
            Hecho en México <Clock />
          </div>
          <Link
            href={site.signupUrl}
            className="bg-accent-strong px-5 py-4 text-right font-mono text-xs uppercase tracking-widest text-white transition-colors hover:bg-ink"
          >
            Prueba gratis
          </Link>
        </div>
      </header>

      <section className="border-b border-ink px-5 pb-8 pt-10">
        <Logotipo className="h-auto w-full" />
        <div className="mt-10 grid gap-8 md:grid-cols-[2fr_1fr] md:items-end">
          <h1 className="text-4xl font-bold leading-[1] tracking-[-0.03em] sm:text-6xl">
            El sistema que lleva tu negocio de la{" "}
            <span className="bg-accent-strong px-2 text-white">cita</span> al{" "}
            <span className="bg-accent-strong px-2 text-white">
              corte de caja
            </span>
            .
          </h1>
          <div>
            <p className="text-lg">
              Agenda, cobro, caja, comisiones y finanzas para barberías y
              salones.
            </p>
            <Link
              href={site.signupUrl}
              className="mt-6 flex items-center justify-between border border-ink px-5 py-4 font-mono text-sm uppercase tracking-widest transition-colors hover:bg-ink hover:text-white"
            >
              Empezar {site.trialDays} días gratis{" "}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <Ticker />

      <section className="grid border-b border-ink md:grid-cols-4">
        {big.map((b, i) => (
          <div
            key={b.l}
            className={`border-ink p-6 ${i < 3 ? "border-b md:border-b-0 md:border-r" : ""}`}
          >
            <p className="text-8xl font-bold leading-none tracking-tighter text-accent-strong">
              {b.n}
            </p>
            <p className="mt-6 font-mono text-xs uppercase tracking-widest">
              {b.l}
            </p>
            <p className="mt-2 text-ink-soft">{b.d}</p>
          </div>
        ))}
      </section>

      <section className="grid border-b border-ink md:grid-cols-2">
        <div className="border-b border-ink p-6 sm:p-10 md:border-b-0 md:border-r">
          <p className="font-mono text-xs uppercase tracking-widest text-accent-strong">
            Corte de caja
          </p>
          <h2 className="mt-4 text-5xl font-bold leading-[1] tracking-[-0.03em]">
            Lo que ninguna app de agenda hace
          </h2>
          <p className="mt-6 max-w-md text-lg text-ink-soft">
            Gestaly sigue después de la cita: cobra, reparte comisiones, cuenta
            la caja y te dice cuánto le queda al negocio.
          </p>
        </div>
        <div className="grid place-items-center bg-[#f4f2fb] p-6 sm:p-10">
          <div className="w-full max-w-sm border border-ink bg-white">
            <CorteMock />
          </div>
        </div>
      </section>

      <section className="border-b border-ink">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink px-5 py-4">
          <h2 className="font-mono text-xs uppercase tracking-widest">
            Precios en MXN al mes, más IVA
          </h2>
          <div className="flex">
            {sizes.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSize(s.id)}
                className={`border border-ink px-3 py-1.5 font-mono text-xs uppercase -ml-px ${size === s.id ? "bg-ink text-white" : ""}`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid md:grid-cols-3">
          {plans.map((p, i) => (
            <div
              key={p.id}
              className={`p-6 ${i < 2 ? "border-b border-ink md:border-b-0 md:border-r" : ""} ${p.highlight ? "bg-ink text-white" : ""}`}
            >
              <p className="font-mono text-xs uppercase tracking-widest">
                {p.name}
              </p>
              <p className="mt-4 text-6xl font-bold tracking-tighter tabular-nums">
                {mxn(p.prices[size].monthly)}
              </p>
              <ul
                className={`mt-6 space-y-1.5 text-sm ${p.highlight ? "text-white/80" : "text-ink-soft"}`}
              >
                {p.features.map((f) => (
                  <li key={f}>+ {f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="grid md:grid-cols-[2fr_1fr]">
        <div className="border-b border-ink p-6 sm:p-10 md:border-b-0 md:border-r">
          <h2 className="text-5xl font-bold leading-[1] tracking-[-0.03em] sm:text-7xl">
            Nació en Crabs Barbershop.
          </h2>
        </div>
        <Link
          href={site.signupUrl}
          className="flex items-end bg-accent-strong p-6 text-3xl font-bold text-white transition-colors hover:bg-ink sm:p-10"
        >
          Crear mi cuenta gratis →
        </Link>
      </section>
    </div>
  );
}
