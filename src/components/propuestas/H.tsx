"use client";

// Propuesta H: corta y con las pantallas reales del sistema (capturas con datos de ejemplo).

import Link from "next/link";
import { useEffect, useState } from "react";
import { mxn, plans, site, sizes, type Size } from "@/lib/site";
import { Logotipo } from "../brand";

const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";

type Vista = "inicio" | "agenda" | "cobro" | "movimientos" | "analitica";

const VISTAS: {
  id: Vista;
  nombre: string;
  titulo: string;
  puntos: string[];
  alto: number;
}[] = [
  {
    id: "inicio",
    nombre: "Inicio",
    titulo: "Cómo va el día, en cuanto abres.",
    puntos: [
      "Lo que llevan hoy contra tu meta del día",
      "Quién llegó a su cita y a quién falta cobrar",
      "Lo que lleva cada persona del equipo",
    ],
    alto: 1991,
  },
  {
    id: "agenda",
    nombre: "Agenda",
    titulo: "Las citas de todo el equipo, día por persona.",
    puntos: [
      "Vista por persona, semana, lista o línea del tiempo",
      "Nueva cita en un toque o desde tu página de reservas",
      "Tus clientes reservan sin crear cuenta",
    ],
    alto: 1576,
  },
  {
    id: "cobro",
    nombre: "Cobro",
    titulo: "Eliges los servicios, quién atendió y cómo pagó.",
    puntos: [
      "Efectivo, transferencia o tarjeta, y calcula el cambio",
      "Descuento, propina y pago dividido",
      "Cada venta con folio, ligada a la caja abierta",
    ],
    alto: 1364,
  },
  {
    id: "movimientos",
    nombre: "Movimientos",
    titulo: "Cada venta, corte y gasto, con folio y hora.",
    puntos: [
      "Lo que entró, lo que salió y la ganancia del mes",
      "Los cortes con faltante te piden decidir qué pasó",
      "Busca, filtra por persona o fecha y descarga",
    ],
    alto: 2200,
  },
  {
    id: "analitica",
    nombre: "Analítica",
    titulo: "Lo vendido, lo que quedó y cómo va cada quien.",
    puntos: [
      "Ventas del mes contra el mes anterior",
      "Resultado después de pagos al equipo y egresos",
      "Rendimiento y ventas por persona",
    ],
    alto: 1649,
  },
];

export default function PropuestaH() {
  const [v, setV] = useState<Vista>("inicio");
  const [cel, setCel] = useState(false);
  const [size, setSize] = useState<Size>("equipo");
  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches) setCel(true);
  }, []);
  const info = VISTAS.find((x) => x.id === v)!;

  return (
    <main className="overflow-x-clip bg-white">
      <header className="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur">
        <div className={`${wrap} flex h-14 items-center justify-between`}>
          <Logotipo className="h-[17px] w-auto" />
          <nav className="hidden gap-7 text-sm text-ink-soft sm:flex">
            <a href="#sistema" className="hover:text-ink">
              El sistema
            </a>
            <a href="#precios" className="hover:text-ink">
              Precios
            </a>
          </nav>
          <a
            href={site.signupUrl}
            className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white"
          >
            Prueba gratis
          </a>
        </div>
      </header>

      <section id="sistema" className="relative scroll-mt-14 pt-14 sm:pt-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(55%_60%_at_50%_0%,rgba(124,92,255,0.13),transparent)]" />
        <div className={`${wrap} relative text-center`}>
          <h1 className="mx-auto max-w-3xl text-[2.6rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl">
            Agenda, cobro, movimientos y analítica.{" "}
            <span className="text-gradient">En un solo sistema.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-ink-soft">
            Para barberías y salones. Así se ve por dentro, tal cual.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={site.signupUrl}
              className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white"
            >
              Empezar {site.trialDays} días gratis
            </a>
            <a
              href="#precios"
              className="rounded-full border border-line px-6 py-3 text-sm font-medium"
            >
              Ver precios
            </a>
          </div>
        </div>

        <div className={`${wrap} relative mt-12`}>
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <div className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-white p-1">
              {VISTAS.map((x) => (
                <button
                  key={x.id}
                  type="button"
                  onClick={() => setV(x.id)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-sm transition ${v === x.id ? "bg-ink text-white" : "text-ink-soft hover:text-ink"}`}
                >
                  {x.nombre}
                </button>
              ))}
            </div>
            <div className="flex gap-1 rounded-full border border-line bg-white p-1 text-sm">
              {[
                [false, "Computadora"],
                [true, "Celular"],
              ].map(([c, t]) => (
                <button
                  key={t as string}
                  type="button"
                  onClick={() => setCel(c as boolean)}
                  className={`rounded-full px-3 py-1.5 ${cel === c ? "bg-surface font-medium text-ink" : "text-ink-soft"}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`mt-6 grid items-start gap-8 ${cel ? "md:grid-cols-[minmax(0,380px)_auto] md:justify-center md:gap-20" : ""}`}
          >
            <div
              className={`order-2 ${cel ? "md:order-1 md:max-w-sm md:self-center" : "grid gap-x-10 gap-y-4 lg:order-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]"}`}
            >
              <p className="text-2xl font-semibold leading-tight tracking-tight">
                {info.titulo}
              </p>
              <ul
                className={`space-y-3 ${cel ? "mt-5" : "lg:grid lg:grid-cols-3 lg:gap-6 lg:space-y-0"}`}
              >
                {info.puntos.map((t) => (
                  <li
                    key={t}
                    className="flex gap-2.5 text-[15px] text-ink-soft"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      className="mt-1 size-4 shrink-0 text-accent-strong"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 8.5 6.5 12 13 4.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                    {t}
                  </li>
                ))}
              </ul>
              <p
                className={`text-xs text-ink-faint ${cel ? "mt-6" : "lg:col-span-2"}`}
              >
                Pantalla real del sistema con datos de ejemplo.
                {cel ? "" : " Desliza dentro de la pantalla para ver más."}
              </p>
            </div>

            <div className={`order-1 ${cel ? "md:order-2" : "lg:order-2"}`}>
              {cel ? (
                <div className="mx-auto w-[300px] rounded-[46px] border border-line-strong bg-white p-2.5 shadow-[0_50px_100px_-40px_rgba(30,20,80,0.4)]">
                  <div
                    className="overflow-hidden rounded-[38px] bg-[#e4e8ee]"
                    key={`m-${v}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/app/m-${v}.webp`}
                      alt={`Pantalla de ${info.nombre} en el celular`}
                      width={390}
                      height={844}
                      className="block h-auto w-full"
                    />
                  </div>
                </div>
              ) : (
                <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_40px_80px_-40px_rgba(30,20,80,0.35)]">
                  <div className="flex items-center gap-1.5 border-b border-line bg-surface/70 px-3 py-2.5">
                    <span className="size-2.5 rounded-full bg-ink/10" />
                    <span className="size-2.5 rounded-full bg-ink/10" />
                    <span className="size-2.5 rounded-full bg-ink/10" />
                    <span className="mx-auto rounded-md bg-white px-3 py-0.5 font-mono text-[11px] text-ink-faint">
                      app.gestaly.com
                    </span>
                  </div>
                  <div
                    className="h-[min(600px,64vw)] overflow-y-auto overscroll-contain bg-[#e4e8ee]"
                    key={`d-${v}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/app/d-${v}.webp`}
                      alt={`Pantalla de ${info.nombre} en la computadora`}
                      width={1600}
                      height={info.alto}
                      className="block h-auto w-full"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="precios" className="scroll-mt-14 py-20 sm:py-24">
        <div className={wrap}>
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Un precio fijo. Cero comisiones.
              </h2>
              <p className="mt-2 text-ink-soft">
                Cancela cuando quieras. Anual con 2 meses gratis.
              </p>
            </div>
            <div className="flex gap-1 self-start rounded-full border border-line p-1 text-sm md:self-auto">
              {sizes.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSize(s.id)}
                  className={`rounded-full px-3 py-1.5 ${size === s.id ? "bg-ink text-white" : "text-ink-soft"}`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-8 grid gap-3 md:grid-cols-3">
            {plans.map((p) => (
              <div
                key={p.id}
                className={`flex flex-col rounded-2xl border p-6 ${p.highlight ? "border-ink bg-ink text-white" : "border-line"}`}
              >
                <p className="text-lg font-semibold">{p.name}</p>
                <p
                  className={`text-sm ${p.highlight ? "text-white/60" : "text-ink-soft"}`}
                >
                  {p.tagline}
                </p>
                <p className="mt-5">
                  <span className="text-4xl font-semibold tracking-tight">
                    {mxn(p.prices[size].monthly)}
                  </span>
                  <span
                    className={`text-sm ${p.highlight ? "text-white/60" : "text-ink-faint"}`}
                  >
                    {" "}
                    al mes, más IVA
                  </span>
                </p>
                <ul
                  className={`mt-5 flex-1 space-y-2 text-sm ${p.highlight ? "text-white/80" : "text-ink-soft"}`}
                >
                  {p.features.slice(0, 4).map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <a
                  href={site.signupUrl}
                  className={`mt-6 rounded-full py-2.5 text-center text-sm font-medium ${p.highlight ? "bg-white text-ink" : "border border-line"}`}
                >
                  Probar {site.trialDays} días
                </a>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-ink-faint">
            Plan de por vida con pago único para los primeros{" "}
            {site.foundersSpots} negocios.{" "}
            <Link
              href="/#precios"
              className="text-accent-strong hover:underline"
            >
              Ver comparación completa
            </Link>
          </p>
        </div>
      </section>

      <footer className="border-t border-line py-8">
        <div
          className={`${wrap} flex flex-col items-center justify-between gap-4 sm:flex-row`}
        >
          <Logotipo className="h-3.5 w-auto" />
          <a
            href={site.signupUrl}
            className="text-sm font-medium text-accent-strong"
          >
            Empieza gratis, sin tarjeta →
          </a>
          <span className="text-sm text-ink-faint">Hecho en México</span>
        </div>
      </footer>
    </main>
  );
}
