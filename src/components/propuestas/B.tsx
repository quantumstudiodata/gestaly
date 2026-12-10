"use client";

// Propuesta B: Suave. Degradado lavanda muy ligero, teléfono al centro con avisos
// que flotan y siguen al cursor, módulos en pestañas y precios en tarjetas.

import Link from "next/link";
import { useState } from "react";
import { mxn, plans, site, yearlyOf } from "@/lib/site";
import { Logotipo } from "../brand";
import {
  AgendaMock,
  AppFrame,
  CobroMock,
  CorteMock,
  FinanzasMock,
  PhoneFrame,
  ReservaPhone,
} from "./mocks";

const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";

const floaters = [
  {
    t: "Nueva cita en línea",
    d: "Diego R., mañana 10:00",
    x: "left-0 top-16",
    depth: 18,
  },
  {
    t: "Cobro registrado",
    d: "$451 con tarjeta",
    x: "right-0 top-8",
    depth: -22,
  },
  {
    t: "Corte cerrado",
    d: "Cuadra exacto",
    x: "-left-4 bottom-24",
    depth: -14,
  },
  {
    t: "Comisión de Luis",
    d: "$1,560 hoy",
    x: "-right-2 bottom-36",
    depth: 26,
  },
];

function Hero() {
  const [m, setM] = useState({ x: 0, y: 0 });
  return (
    <section
      className="relative overflow-hidden"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setM({
          x: (e.clientX - r.left) / r.width - 0.5,
          y: (e.clientY - r.top) / r.height - 0.5,
        });
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#f1edff_0%,#faf9ff_45%,#ffffff_100%)]"
        aria-hidden="true"
      />
      <div className={`${wrap} relative pb-24 pt-16 text-center sm:pt-20`}>
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm text-ink-soft shadow-[0_2px_12px_-4px_rgba(91,59,230,0.35)]">
          <span className="size-1.5 rounded-full bg-accent" />
          Hecho en una barbería real
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl text-5xl font-bold leading-[1.02] tracking-[-0.035em] sm:text-7xl">
          El sistema que tu negocio{" "}
          <span className="text-accent-strong">estaba esperando</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-ink-soft">
          Citas, cobro, caja, comisiones y finanzas. Todo conectado, desde tu
          celular.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            href={site.signupUrl}
            className="rounded-2xl bg-accent-strong px-6 py-3.5 font-semibold text-white shadow-[0_12px_30px_-10px_rgba(91,59,230,0.7)] transition-transform hover:-translate-y-0.5"
          >
            Empieza gratis
          </Link>
          <a
            href="#modulos"
            className="rounded-2xl bg-white px-6 py-3.5 font-semibold shadow-[0_4px_16px_-6px_rgba(11,12,13,0.2)]"
          >
            Ver módulos
          </a>
        </div>

        <div className="relative mx-auto mt-16 max-w-3xl">
          <div className="absolute left-1/2 top-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[90px]" />
          <PhoneFrame>
            <ReservaPhone />
          </PhoneFrame>
          {floaters.map((f, i) => (
            <div
              key={f.t}
              className={`absolute hidden ${f.x} w-52 animate-toast rounded-2xl bg-white/90 p-3 text-left shadow-[0_20px_40px_-16px_rgba(30,20,80,0.35)] ring-1 ring-ink/5 backdrop-blur md:block`}
              style={{
                transform: `translate(${m.x * f.depth}px, ${m.y * f.depth}px)`,
                transition: "transform 0.25s ease-out",
                animationDelay: `${300 + i * 150}ms`,
              }}
            >
              <p className="flex items-center gap-2 text-sm font-semibold">
                <span className="grid size-5 place-items-center rounded-full bg-accent text-[10px] text-white">
                  ✓
                </span>
                {f.t}
              </p>
              <p className="mt-0.5 pl-7 text-xs text-ink-soft">{f.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const tabs = [
  {
    id: "agenda",
    label: "Agenda",
    t: "Reservas a cualquier hora",
    d: "Página de reservas sin cuenta del cliente, pago en línea o transferencia, y avisos por WhatsApp en un toque.",
    mock: <AgendaMock />,
  },
  {
    id: "cobro",
    label: "Cobro",
    t: "Cobra en tres toques",
    d: "Servicios y productos, propina aparte, descuentos con motivo, promociones y pago dividido.",
    mock: <CobroMock />,
  },
  {
    id: "caja",
    label: "Caja",
    t: "El corte que cuadra solo",
    d: "Abre con fondo, registra gastos y cierra en 3 pasos: repartir, contar y cerrar. Con folio y ticket.",
    mock: <CorteMock />,
  },
  {
    id: "finanzas",
    label: "Finanzas",
    t: "Lo que de verdad te queda",
    d: "Comisiones automáticas, meta diaria por persona y la ganancia real del mes.",
    mock: <FinanzasMock />,
  },
];

function Modules() {
  const [tab, setTab] = useState(tabs[0].id);
  const t = tabs.find((x) => x.id === tab)!;
  return (
    <section id="modulos" className={`${wrap} py-24`}>
      <h2 className="text-center text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
        Un sistema, cuatro módulos
      </h2>
      <div className="mt-8 flex justify-center">
        <div className="inline-flex gap-1 rounded-2xl bg-surface p-1.5">
          {tabs.map((x) => (
            <button
              key={x.id}
              type="button"
              onClick={() => setTab(x.id)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                tab === x.id
                  ? "bg-white text-accent-strong shadow-[0_4px_14px_-6px_rgba(91,59,230,0.4)]"
                  : "text-ink-soft"
              }`}
            >
              {x.label}
            </button>
          ))}
        </div>
      </div>
      <div
        key={tab}
        className="mt-12 grid animate-toast items-center gap-10 rounded-[32px] bg-[linear-gradient(135deg,#f3f0ff,#ffffff)] p-8 ring-1 ring-accent/15 md:grid-cols-2 md:p-12"
      >
        <div>
          <h3 className="text-3xl font-bold tracking-tight">{t.t}</h3>
          <p className="mt-4 text-lg text-ink-soft">{t.d}</p>
        </div>
        <AppFrame>{t.mock}</AppFrame>
      </div>
    </section>
  );
}

function Pricing() {
  const [yearly, setYearly] = useState(false);
  return (
    <section
      id="precios"
      className="bg-[linear-gradient(180deg,#ffffff,#f5f2ff)] py-24"
    >
      <div className={wrap}>
        <h2 className="text-center text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
          Precios claros
        </h2>
        <p className="mt-3 text-center text-ink-soft">
          Precios para un equipo de hasta 6 personas. Sin comisiones por cita.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3 text-sm font-medium">
          <span className={yearly ? "text-ink-faint" : ""}>Mensual</span>
          <button
            type="button"
            role="switch"
            aria-checked={yearly}
            aria-label="Pago anual"
            onClick={() => setYearly(!yearly)}
            className={`relative h-7 w-12 rounded-full transition-colors ${yearly ? "bg-accent-strong" : "bg-ink/15"}`}
          >
            <span
              className={`absolute top-1 size-5 rounded-full bg-white shadow transition-all ${yearly ? "left-6" : "left-1"}`}
            />
          </button>
          <span className={yearly ? "" : "text-ink-faint"}>
            Anual, 2 meses gratis
          </span>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((p) => {
            const price = yearly
              ? Math.round(yearlyOf(p.prices.equipo.monthly) / 12)
              : p.prices.equipo.monthly;
            return (
              <div
                key={p.id}
                className={`rounded-[28px] p-8 ${
                  p.highlight
                    ? "bg-accent-strong text-white shadow-[0_30px_60px_-20px_rgba(91,59,230,0.6)] lg:-translate-y-4"
                    : "bg-white shadow-[0_20px_40px_-24px_rgba(11,12,13,0.25)] ring-1 ring-ink/5"
                }`}
              >
                <h3 className="text-xl font-bold">{p.name}</h3>
                <p
                  className={`mt-1 text-sm ${p.highlight ? "text-white/70" : "text-ink-soft"}`}
                >
                  {p.tagline}
                </p>
                <p className="mt-6 text-5xl font-bold tracking-tight">
                  {mxn(price)}
                </p>
                <p
                  className={`text-sm ${p.highlight ? "text-white/70" : "text-ink-faint"}`}
                >
                  al mes, más IVA
                </p>
                <ul className="mt-6 space-y-2.5 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span
                        className={
                          p.highlight ? "text-white" : "text-accent-strong"
                        }
                      >
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={site.signupUrl}
                  className={`mt-8 block rounded-2xl py-3 text-center font-semibold ${
                    p.highlight
                      ? "bg-white text-accent-strong"
                      : "bg-ink text-white"
                  }`}
                >
                  Probar {site.trialDays} días gratis
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function PropuestaB() {
  return (
    <div className="font-[family-name:var(--font-jakarta)] text-ink">
      <header className="absolute inset-x-0 top-0 z-40">
        <div
          className={`${wrap} mt-4 flex h-14 items-center justify-between rounded-2xl bg-white/70 px-5 shadow-[0_8px_30px_-12px_rgba(30,20,80,0.25)] backdrop-blur-xl`}
        >
          <Logotipo className="h-4 w-auto" />
          <nav className="hidden gap-7 text-sm font-medium text-ink-soft md:flex">
            <a href="#modulos">Módulos</a>
            <a href="#precios">Precios</a>
          </nav>
          <Link
            href={site.signupUrl}
            className="rounded-xl bg-ink px-4 py-2 text-sm font-semibold text-white"
          >
            Entrar
          </Link>
        </div>
      </header>
      <div className="pt-20">
        <Hero />
      </div>
      <Modules />
      <Pricing />
      <section className={`${wrap} py-24`}>
        <div className="rounded-[36px] bg-ink px-8 py-16 text-center text-white">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Pruébalo {site.trialDays} días gratis
          </h2>
          <p className="mt-3 text-white/60">
            Sin tarjeta. Cancela cuando quieras.
          </p>
          <Link
            href={site.signupUrl}
            className="mt-8 inline-block rounded-2xl bg-white px-6 py-3.5 font-semibold text-ink"
          >
            Crear mi cuenta
          </Link>
        </div>
      </section>
    </div>
  );
}
