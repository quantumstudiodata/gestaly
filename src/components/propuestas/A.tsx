"use client";

// Propuesta A: Editorial. Tipografía grande, mucho aire, listas en vez de mosaicos
// y una narrativa con scroll: el texto avanza y la pantalla de la app cambia.

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { mxn, plans, site, sizes, type Size } from "@/lib/site";
import { Logotipo } from "../brand";
import {
  AgendaMock,
  AppFrame,
  CobroMock,
  CorteMock,
  FinanzasMock,
  InicioMock,
} from "./mocks";

const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";

const chapters = [
  {
    n: "01",
    t: "Las citas llegan solas",
    d: "Tu enlace de reservas trabaja a cualquier hora. El cliente elige servicio, persona y horario, y puede pagar en línea o por transferencia.",
    mock: <AgendaMock />,
    url: "app.gestally.com/citas",
  },
  {
    n: "02",
    t: "Cobras en tres toques",
    d: "Qué se hizo, quién atendió y cómo pagó. Propina aparte, descuentos con motivo y pago dividido.",
    mock: <CobroMock />,
    url: "app.gestally.com/cobrar",
  },
  {
    n: "03",
    t: "La caja cuadra sola",
    d: "Al cerrar, Gestaly reparte comisiones, te pide contar y te dice si cuadra. Cada corte sale con folio y ticket.",
    mock: <CorteMock />,
    url: "app.gestally.com/caja",
  },
  {
    n: "04",
    t: "Sabes cuánto te queda",
    d: "Ventas menos comisiones, sueldos y gastos. Tu meta del mes se vuelve meta diaria por persona.",
    mock: <FinanzasMock />,
    url: "app.gestally.com/finanzas",
  },
];

function Story() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting)
            setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <section
      className={`${wrap} grid gap-10 py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-20`}
    >
      <ol>
        {chapters.map((c, i) => (
          <li
            key={c.n}
            data-i={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className="flex min-h-[55vh] flex-col justify-center border-t border-line py-10 first:border-t-0"
          >
            <span
              className={`font-mono text-sm transition-colors duration-300 ${active === i ? "text-accent-strong" : "text-ink-faint"}`}
            >
              {c.n}
            </span>
            <h3
              className={`mt-3 text-4xl font-semibold leading-[1.05] tracking-tight transition-colors duration-300 sm:text-5xl ${
                active === i ? "text-ink" : "text-ink/25"
              }`}
            >
              {c.t}
            </h3>
            <p className="mt-4 max-w-md text-lg text-ink-soft">{c.d}</p>
            <div className="mt-8 lg:hidden">
              <AppFrame url={c.url}>{c.mock}</AppFrame>
            </div>
          </li>
        ))}
      </ol>
      <div className="hidden lg:block">
        <div className="sticky top-28">
          <div className="relative">
            {chapters.map((c, i) => (
              <div
                key={c.n}
                className={`transition-all duration-500 ${
                  active === i
                    ? "relative opacity-100"
                    : "pointer-events-none absolute inset-0 translate-y-4 opacity-0"
                }`}
              >
                <AppFrame url={c.url}>{c.mock}</AppFrame>
              </div>
            ))}
          </div>
          <div className="mt-6 flex gap-2">
            {chapters.map((c, i) => (
              <span
                key={c.n}
                className={`h-1 flex-1 rounded-full transition-colors duration-300 ${active >= i ? "bg-ink" : "bg-ink/10"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingList() {
  const [size, setSize] = useState<Size>("equipo");
  return (
    <section id="precios" className="border-t border-line py-24">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-xl text-5xl font-semibold leading-[1.02] tracking-tight">
            Un precio fijo. Cero comisiones.
          </h2>
          <div className="flex gap-1 rounded-full border border-line p-1 text-sm">
            {sizes.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSize(s.id)}
                className={`rounded-full px-4 py-2 font-medium transition-colors ${size === s.id ? "bg-ink text-white" : "text-ink-soft hover:text-ink"}`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
        <ul className="mt-12 divide-y divide-line border-y border-line">
          {plans.map((p) => (
            <li
              key={p.id}
              className="grid gap-4 py-8 md:grid-cols-[1fr_2fr_auto] md:items-center"
            >
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">
                  {p.name}
                </h3>
                <p className="text-ink-soft">{p.tagline}</p>
              </div>
              <p className="text-ink-soft">{p.features.join(". ")}.</p>
              <div className="flex items-center gap-6 md:justify-end">
                <p className="text-right">
                  <span className="block text-3xl font-semibold tabular-nums">
                    {mxn(p.prices[size].monthly)}
                  </span>
                  <span className="text-xs text-ink-faint">
                    al mes, más IVA
                  </span>
                </p>
                <Link
                  href={site.signupUrl}
                  className={`rounded-full px-5 py-2.5 text-sm font-medium ${p.highlight ? "bg-ink text-white" : "border border-line-strong"}`}
                >
                  Probar
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-ink-faint">
          Prueba {site.trialDays} días sin tarjeta. Anual con 2 meses gratis.
          Plan de por vida para los primeros {site.foundersSpots} negocios.
        </p>
      </div>
    </section>
  );
}

export default function PropuestaA() {
  return (
    <div className="bg-white text-ink">
      <header className="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur-xl">
        <div className={`${wrap} flex h-16 items-center justify-between`}>
          <Logotipo className="h-[18px] w-auto" />
          <nav className="hidden gap-8 text-sm text-ink-soft md:flex">
            <a href="#producto" className="hover:text-ink">
              Producto
            </a>
            <a href="#precios" className="hover:text-ink">
              Precios
            </a>
            <a href="#historia" className="hover:text-ink">
              Historia
            </a>
          </nav>
          <Link
            href={site.signupUrl}
            className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white"
          >
            Prueba gratis
          </Link>
        </div>
      </header>

      <section
        className={`${wrap} grid items-end gap-12 pb-16 pt-20 lg:grid-cols-[1.2fr_1fr]`}
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-strong">
            Sistema para barberías y salones
          </p>
          <h1 className="mt-6 text-[52px] font-semibold leading-[0.95] tracking-[-0.045em] sm:text-[88px]">
            Agenda.
            <br />
            Cobra.
            <br />
            <span className="text-ink/25">Cierra caja.</span>
          </h1>
          <p className="mt-8 max-w-lg text-xl text-ink-soft">
            Todo tu negocio en un solo sistema: citas, cobro, corte de caja,
            comisiones y finanzas.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              href={site.signupUrl}
              className="rounded-full bg-ink px-6 py-3.5 font-medium text-white"
            >
              Empieza gratis {site.trialDays} días
            </Link>
            <a
              href="#producto"
              className="font-medium underline decoration-accent decoration-2 underline-offset-8"
            >
              Ver cómo funciona
            </a>
          </div>
        </div>
        <AppFrame url="app.gestally.com" className="lg:translate-y-10">
          <InicioMock />
        </AppFrame>
      </section>

      <div className={wrap}>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
          {[
            ["0%", "comisión por cita"],
            ["3 pasos", "para cerrar caja"],
            ["5 formas", "de pagar al equipo"],
            [`${site.trialDays} días`, "gratis, sin tarjeta"],
          ].map(([a, b]) => (
            <div key={a} className="bg-white p-6">
              <p className="text-3xl font-semibold tracking-tight">{a}</p>
              <p className="mt-1 text-sm text-ink-soft">{b}</p>
            </div>
          ))}
        </div>
      </div>

      <div id="producto">
        <Story />
      </div>

      <section id="historia" className="border-t border-line bg-surface py-24">
        <div className={`${wrap} max-w-4xl`}>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-strong">
            Nuestra historia
          </p>
          <p className="mt-6 text-3xl font-medium leading-[1.25] tracking-tight sm:text-4xl">
            Gestaly nació en Crabs Barbershop. La agenda vivía en el celular,
            los cobros en una libreta y nadie sabía bien cómo iba el mes.{" "}
            <span className="text-ink-faint">
              Lo construimos para resolverlo, y ahora lo abrimos para todos.
            </span>
          </p>
        </div>
      </section>

      <PricingList />

      <section className={`${wrap} py-28 text-center`}>
        <h2 className="mx-auto max-w-3xl text-5xl font-semibold leading-[1] tracking-[-0.04em] sm:text-7xl">
          Tu negocio en orden, desde hoy.
        </h2>
        <Link
          href={site.signupUrl}
          className="mt-10 inline-block rounded-full bg-ink px-7 py-4 font-medium text-white"
        >
          Crear mi cuenta gratis
        </Link>
      </section>

      <footer className="border-t border-line">
        <div
          className={`${wrap} flex items-center justify-between py-8 text-sm text-ink-faint`}
        >
          <Logotipo className="h-3.5 w-auto text-ink" />
          <span>Hecho en México</span>
        </div>
      </footer>
    </div>
  );
}
