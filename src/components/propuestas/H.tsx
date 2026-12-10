"use client";

// Propuesta H: corta y con las pantallas reales del sistema (capturas con datos de ejemplo).

import Link from "next/link";
import { useEffect, useState } from "react";
import { mxn, plans, site, sizes, type Size } from "@/lib/site";
import { Logotipo } from "../brand";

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

const Flecha = () => (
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

export default function PropuestaH() {
  const [v, setV] = useState<Vista>("inicio");
  const [cel, setCel] = useState(false);
  const [size, setSize] = useState<Size>("equipo");
  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches) setCel(true);
  }, []);
  const info = VISTAS.find((x) => x.id === v)!;

  return (
    <main className="espejo">
      <header className="barra">
        <div className="e-wrap barra-in">
          <Logotipo className="h-[16px] w-auto" />
          <div className="hidden justify-self-center sm:block">
            <nav className="nav glass" aria-label="Secciones">
              <a href="#sistema" aria-current="page">
                El sistema
              </a>
              <a href="#precios">Precios</a>
            </nav>
          </div>
          <div className="justify-self-end">
            <a href={site.signupUrl} className="bt solo">
              Prueba gratis
            </a>
          </div>
        </div>
      </header>

      <section id="sistema" className="scroll-mt-20 pt-14 sm:pt-20">
        <div className="e-wrap text-center">
          <span className="lab">Agenda, cobro, movimientos y analítica</span>
          <h1 className="display mx-auto mt-5 max-w-4xl text-[3.4rem] sm:text-[6rem]">
            <span style={{ color: "#6b7b8c" }}>Todo tu negocio,</span> en un
            solo sistema
          </h1>
          <p className="muted mx-auto mt-5 max-w-xl text-[17px]">
            Para barberías y salones. Así se ve por dentro, tal cual.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href={site.signupUrl} className="bt">
              Empezar {site.trialDays} días gratis <Flecha />
            </a>
            <a href="#precios" className="bt sec solo">
              Ver precios
            </a>
          </div>
        </div>

        <div className="e-wrap mt-12">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <div className="nav glass max-w-full">
              {VISTAS.map((x) => (
                <button
                  key={x.id}
                  type="button"
                  aria-pressed={v === x.id}
                  onClick={() => setV(x.id)}
                >
                  {x.nombre}
                </button>
              ))}
            </div>
            <div className="nav glass claro">
              {[
                [false, "Computadora"],
                [true, "Celular"],
              ].map(([c, t]) => (
                <button
                  key={t as string}
                  type="button"
                  aria-pressed={cel === c}
                  onClick={() => setCel(c as boolean)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`mt-6 grid items-start gap-6 ${cel ? "md:grid-cols-[minmax(0,380px)_auto] md:justify-center md:gap-20" : ""}`}
          >
            <div
              className={`order-2 ${cel ? "md:order-1 md:self-center" : "glass grid gap-x-10 gap-y-4 p-6 lg:order-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]"}`}
            >
              <div>
                <span className="lab">{info.nombre}</span>
                <p className="titulo mt-2">{info.titulo}</p>
              </div>
              <ul
                className={`grid gap-3 ${cel ? "mt-5" : "lg:grid-cols-3 lg:gap-5 lg:self-center"}`}
              >
                {info.puntos.map((t) => (
                  <li key={t} className="muted flex gap-2.5 text-[14.5px]">
                    <span
                      className="mt-[7px] size-1.5 shrink-0 rounded-full"
                      style={{ background: "#4b6274" }}
                    />
                    {t}
                  </li>
                ))}
              </ul>
              <p className={`faint text-xs ${cel ? "mt-6" : "lg:col-span-2"}`}>
                Pantalla real del sistema con datos de ejemplo.
                {cel ? "" : " Desliza dentro de la pantalla para ver más."}
              </p>
            </div>

            <div className={`order-1 ${cel ? "md:order-2" : "lg:order-2"}`}>
              {cel ? (
                <div
                  className="glass mx-auto w-[300px] rounded-[46px] p-2.5"
                  style={{
                    boxShadow: "var(--e-pop), var(--e-hi)",
                    borderRadius: 46,
                  }}
                >
                  <div
                    className="pantalla overflow-hidden rounded-[38px]"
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
                <div
                  className="glass overflow-hidden p-2"
                  style={{ boxShadow: "var(--e-pop), var(--e-hi)" }}
                >
                  <div
                    className="pantalla h-[min(600px,64vw)] overflow-y-auto overscroll-contain rounded-[14px]"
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

      <section id="precios" className="scroll-mt-20 py-20 sm:py-24">
        <div className="e-wrap">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="lab">Precios</span>
              <h2 className="display mt-3 text-5xl sm:text-6xl">
                <span style={{ color: "#6b7b8c" }}>Un precio fijo.</span> Cero
                comisiones
              </h2>
              <p className="muted mt-3">
                Cancela cuando quieras. Anual con 2 meses gratis.
              </p>
            </div>
            <div className="nav glass claro self-start md:self-auto">
              {sizes.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={size === s.id}
                  onClick={() => setSize(s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {plans.map((p) => (
              <div
                key={p.id}
                className={`flex flex-col p-6 ${p.highlight ? "oscuro" : "glass"}`}
              >
                <div className="flex items-center justify-between">
                  <span className="lab">Plan {p.name}</span>
                  {p.highlight && <span className="lab">El más elegido</span>}
                </div>
                <p className="mt-4 flex items-baseline gap-2">
                  <span className="cifra text-[64px]">
                    {mxn(p.prices[size].monthly)}
                  </span>
                  <span className="faint text-sm">al mes, más IVA</span>
                </p>
                <p className="muted mt-1 text-sm">{p.tagline}</p>
                <ul className="mt-5 grid flex-1 content-start">
                  {p.features.slice(0, 4).map((f) => (
                    <li
                      key={f}
                      className={`py-2.5 text-[14px] ${p.highlight ? "border-t border-white/10" : "linea"}`}
                    >
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={site.signupUrl}
                  className={`bt grande mt-5 ${p.highlight ? "sec" : ""}`}
                >
                  Probar {site.trialDays} días <Flecha />
                </a>
              </div>
            ))}
          </div>
          <p className="faint mt-5 text-sm">
            Plan de por vida con pago único para los primeros{" "}
            {site.foundersSpots} negocios.{" "}
            <Link
              href="/#precios"
              className="font-semibold"
              style={{ color: "#4b6274" }}
            >
              Ver comparación completa
            </Link>
          </p>
        </div>
      </section>

      <footer className="pb-10">
        <div className="e-wrap">
          <div className="glass flex flex-col items-center justify-between gap-4 px-6 py-5 sm:flex-row">
            <Logotipo className="h-3.5 w-auto" />
            <a href={site.signupUrl} className="bt">
              Empieza gratis, sin tarjeta <Flecha />
            </a>
            <span className="lab">Hecho en México</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
