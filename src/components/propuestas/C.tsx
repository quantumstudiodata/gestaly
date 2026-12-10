"use client";

// Propuesta C: Configurador. El visitante arma su Gestaly con interruptores y ve
// en vivo el plan que le toca, el precio y cómo queda el menú de su app.

import Link from "next/link";
import { useRef, useState } from "react";
import { mxn, plans, site, sizes, type Size } from "@/lib/site";
import { Logotipo } from "../brand";
import { AnimatedNumber } from "../ui";
import {
  AgendaMock,
  AppFrame,
  CobroMock,
  CorteMock,
  FinanzasMock,
  InicioMock,
} from "./mocks";

const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";

function Switch({
  on,
  onChange,
  label,
  disabled,
}: {
  on: boolean;
  onChange: () => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={disabled}
      onClick={onChange}
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-200 ${on ? "bg-ink" : "bg-ink/15"} disabled:opacity-60`}
    >
      <span
        className={`absolute top-1 size-5 rounded-full bg-white shadow transition-all duration-200 ${on ? "left-6" : "left-1"}`}
      />
    </button>
  );
}

const menuBase = ["Inicio", "Citas y agenda", "Reservas en línea", "Reseñas"];
const menuCaja = ["Cobrar", "Caja y cortes", "Ventas", "Libreta del contador"];
const menuCompleto = ["Equipo y comisiones", "Finanzas", "Metas", "Ideas"];

function Builder() {
  const [caja, setCaja] = useState(true);
  const [completo, setCompleto] = useState(false);
  const [size, setSize] = useState<Size>("equipo");
  const plan = completo ? plans[2] : caja ? plans[1] : plans[0];
  const menu = [
    ...menuBase,
    ...(caja || completo ? menuCaja : []),
    ...(completo ? menuCompleto : []),
  ];

  return (
    <div className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-[0_40px_80px_-40px_rgba(30,20,80,0.35)] md:grid-cols-[1.2fr_1fr]">
      <div className="p-6 sm:p-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-strong">
          Arma tu Gestaly
        </p>
        <ul className="mt-5 divide-y divide-line">
          <li className="flex items-center justify-between gap-4 py-4">
            <span>
              <span className="block font-semibold">Agenda y reservas</span>
              <span className="text-sm text-ink-soft">
                Citas, página de reservas, avisos por WhatsApp.
              </span>
            </span>
            <Switch on onChange={() => {}} label="Agenda" disabled />
          </li>
          <li className="flex items-center justify-between gap-4 py-4">
            <span>
              <span className="block font-semibold">Cobro y caja</span>
              <span className="text-sm text-ink-soft">
                Cobrar, promociones, corte de caja, libreta.
              </span>
            </span>
            <Switch
              on={caja || completo}
              label="Cobro y caja"
              onChange={() => {
                if (caja || completo) {
                  setCaja(false);
                  setCompleto(false);
                } else setCaja(true);
              }}
            />
          </li>
          <li className="flex items-center justify-between gap-4 py-4">
            <span>
              <span className="block font-semibold">Equipo y finanzas</span>
              <span className="text-sm text-ink-soft">
                Comisiones, metas, ganancia real, Ideas.
              </span>
            </span>
            <Switch
              on={completo}
              label="Equipo y finanzas"
              onChange={() => {
                setCompleto(!completo);
                if (!completo) setCaja(true);
              }}
            />
          </li>
        </ul>
        <p className="mt-5 text-sm font-medium">¿Quién va a usarlo?</p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {sizes.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSize(s.id)}
              className={`rounded-xl border px-2 py-2.5 text-sm transition-all ${
                size === s.id
                  ? "border-ink bg-ink text-white"
                  : "border-line-strong text-ink-soft hover:text-ink"
              }`}
            >
              <span className="block font-medium">{s.label}</span>
              <span className="block text-[11px] opacity-70">{s.detail}</span>
            </button>
          ))}
        </div>
        <div className="mt-6 flex items-end justify-between rounded-2xl bg-surface p-5">
          <div>
            <p className="text-sm text-ink-soft">Tu plan</p>
            <p className="text-2xl font-semibold">{plan.name}</p>
          </div>
          <div className="text-right">
            <p className="text-4xl font-semibold tracking-tight">
              <AnimatedNumber value={plan.prices[size].monthly} format={mxn} />
            </p>
            <p className="text-xs text-ink-faint">al mes, más IVA</p>
          </div>
        </div>
        <Link
          href={site.signupUrl}
          className="mt-4 block rounded-xl bg-ink py-3.5 text-center font-semibold text-white"
        >
          Probar {plan.name} {site.trialDays} días gratis
        </Link>
      </div>

      <div className="border-t border-line bg-[#f4f2fb] p-6 sm:p-8 md:border-l md:border-t-0">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-faint">
          Así se ve tu menú
        </p>
        <div className="mt-5 rounded-2xl bg-white p-3 shadow-[0_20px_40px_-24px_rgba(30,20,80,0.4)]">
          <Logotipo className="mx-2 mb-3 mt-1 h-3 w-auto" />
          <ul className="space-y-0.5">
            {menu.map((m, i) => (
              <li
                key={m}
                className={`animate-slide-in rounded-lg px-3 py-2 text-sm ${i === 0 ? "bg-ink text-white" : "text-ink-soft"}`}
                style={{ animationDelay: `${i * 25}ms` }}
              >
                {m}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-xs text-ink-faint">
          {menu.length} secciones en tu app
        </p>
      </div>
    </div>
  );
}

const cards = [
  {
    t: "Agenda",
    d: "Línea del tiempo con la hora actual, bloqueo de horarios y nueva cita paso a paso.",
    mock: <AgendaMock />,
  },
  {
    t: "Cobro",
    d: "Qué se hizo, quién atendió y cómo pagó. Folio automático y nada se cobra dos veces.",
    mock: <CobroMock />,
  },
  {
    t: "Corte de caja",
    d: "Repartir, contar y cerrar. Si falta o sobra, pide explicación.",
    mock: <CorteMock />,
  },
  {
    t: "Finanzas",
    d: "Ventas menos comisiones, sueldos y gastos. Meta diaria por persona.",
    mock: <FinanzasMock />,
  },
  {
    t: "Inicio",
    d: "Lo que entró hoy, la meta y cómo va cada persona del equipo.",
    mock: <InicioMock />,
  },
];

function Carousel() {
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: number) =>
    ref.current?.scrollBy({ left: d * 380, behavior: "smooth" });
  return (
    <section className="py-24">
      <div className={`${wrap} flex items-end justify-between gap-6`}>
        <h2 className="max-w-lg text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
          Recorre la app
        </h2>
        <div className="flex gap-2">
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              aria-label={d < 0 ? "Anterior" : "Siguiente"}
              onClick={() => go(d)}
              className="grid size-11 place-items-center rounded-full border border-line-strong transition-colors hover:bg-ink hover:text-white"
            >
              <svg
                viewBox="0 0 16 16"
                className={`size-4 ${d < 0 ? "rotate-180" : ""}`}
                aria-hidden="true"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          ))}
        </div>
      </div>
      <div
        ref={ref}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 sm:px-[max(2rem,calc((100vw-72rem)/2+2rem))]"
      >
        {cards.map((c) => (
          <article
            key={c.t}
            className="w-[320px] shrink-0 snap-start sm:w-[360px]"
          >
            <AppFrame>{c.mock}</AppFrame>
            <h3 className="mt-5 text-xl font-semibold">{c.t}</h3>
            <p className="mt-1 text-ink-soft">{c.d}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function PropuestaC() {
  return (
    <div className="bg-white text-ink">
      <header className="border-b border-line">
        <div className={`${wrap} flex h-16 items-center justify-between`}>
          <Logotipo className="h-[18px] w-auto" />
          <Link
            href={site.signupUrl}
            className="rounded-full border border-line-strong px-4 py-2 text-sm font-medium"
          >
            Entrar
          </Link>
        </div>
      </header>

      <section
        className={`${wrap} grid items-center gap-12 py-16 lg:grid-cols-[0.9fr_1.3fr]`}
      >
        <div>
          <h1 className="text-5xl font-semibold leading-[1] tracking-[-0.04em] sm:text-6xl">
            Paga solo por lo que{" "}
            <span className="bg-accent-soft px-2 text-accent-strong">
              sí usas
            </span>
          </h1>
          <p className="mt-6 text-lg text-ink-soft">
            Gestaly es agenda, cobro, caja, comisiones y finanzas en un solo
            sistema. Enciende lo que necesitas hoy y suma lo demás cuando tu
            negocio crezca.
          </p>
          <ul className="mt-8 space-y-2 text-sm text-ink-soft">
            <li>Sin comisiones por cita ni por cliente nuevo.</li>
            <li>Prueba {site.trialDays} días sin tarjeta.</li>
            <li>Cancela o cambia de plan cuando quieras.</li>
          </ul>
        </div>
        <Builder />
      </section>

      <Carousel />

      <section className="border-t border-line bg-surface py-24">
        <div className={`${wrap} text-center`}>
          <h2 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Nació en Crabs Barbershop. Ahora es tuyo.
          </h2>
          <Link
            href={site.signupUrl}
            className="mt-8 inline-block rounded-full bg-ink px-6 py-3.5 font-medium text-white"
          >
            Empieza gratis
          </Link>
        </div>
      </section>
    </div>
  );
}
