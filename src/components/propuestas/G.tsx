"use client";

// Propuesta G: Demo en vivo. El hero es la app: el visitante la usa antes de registrarse.

import { useState } from "react";
import { site } from "@/lib/site";
import { Cabecera, Cierre, wrap } from "./comun";
import { PAGINAS } from "./paginas";
import { AppShell, PantallaApp, type Pantalla } from "./pantallas";

export default function PropuestaG() {
  const [p, setP] = useState<Pantalla>("agenda");
  const info = PAGINAS.find((x) => x.id === p)!;
  const ir = (id: Pantalla) => {
    setP(id);
    document
      .getElementById("demo")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="overflow-x-clip bg-[#fbfaff]">
      <Cabecera
        links={[
          ["#demo", "Pruébalo aquí"],
          ["#pantallas", "Pantallas"],
        ]}
      />

      <section className="relative pt-16 sm:pt-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[600px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(124,92,255,0.16),transparent)]" />
        <div className={`${wrap} relative text-center`}>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs text-ink-soft">
            <span className="size-1.5 rounded-full bg-accent" /> Sin
            registrarte: úsalo aquí abajo
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
            No te lo contamos. <span className="text-gradient">Pruébalo.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-ink-soft">
            Agenda una cita, cobra una venta, revisa los movimientos y mira la
            analítica. Es la misma app que usarás.
          </p>
        </div>

        <div id="demo" className={`${wrap} relative mt-12 scroll-mt-20`}>
          <div className="mb-4 hidden flex-wrap items-center justify-center gap-2 sm:flex">
            {PAGINAS.map((x, k) => (
              <button
                key={x.id}
                type="button"
                onClick={() => setP(x.id)}
                className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${p === x.id ? "border-ink bg-ink text-white" : "border-line bg-white text-ink-soft hover:border-line-strong"}`}
              >
                <span className="font-mono text-[10px] opacity-60">
                  {k + 1}
                </span>
                {x.nombre}
              </button>
            ))}
          </div>
          <div className="ring-gradient rounded-[20px] p-px">
            <AppShell
              activa={p}
              onNav={setP}
              className="rounded-[19px] border-0"
            >
              <div key={p} className="animate-[slide-in_.35s_ease]">
                <PantallaApp p={p} />
              </div>
            </AppShell>
          </div>
          <div className="mt-4 flex flex-col items-center justify-between gap-2 text-sm sm:flex-row">
            <p>
              <span className="font-medium">{info.nombre}:</span>{" "}
              <span className="text-ink-soft">{info.prueba}.</span>
            </p>
            <p className="text-xs text-ink-faint">
              {info.plan}. Datos de ejemplo.
            </p>
          </div>
        </div>
      </section>

      <section id="pantallas" className="py-24">
        <div className={wrap}>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Qué hace cada pantalla.
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {PAGINAS.map((x, k) => (
              <article
                key={x.id}
                className="flex flex-col rounded-3xl border border-line bg-white p-6 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-9 place-items-center rounded-xl bg-accent-soft font-mono text-sm text-accent-strong">
                    {k + 1}
                  </span>
                  <span className="text-xs text-ink-faint">{x.plan}</span>
                </div>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">
                  {x.nombre}
                </h3>
                <p className="mt-1 text-lg">{x.titulo}</p>
                <p className="mt-3 text-ink-soft">{x.texto}</p>
                <ul className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
                  {x.puntos.map((t) => (
                    <li key={t} className="flex gap-2">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                      {t}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => ir(x.id)}
                  className="mt-6 self-start text-sm font-medium text-accent-strong hover:underline"
                >
                  Abrir {x.nombre} en la demo ↑
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-16">
        <div className={`${wrap} grid gap-6 text-center sm:grid-cols-3`}>
          {[
            ["Cita", "La agendas o la reserva el cliente"],
            ["Venta", "La cobras desde la cita, con folio"],
            ["Reporte", "Se suma sola a Movimientos y Analítica"],
          ].map(([a, b], k) => (
            <div key={a} className="relative">
              <p className="text-2xl font-semibold">{a}</p>
              <p className="mt-1 text-sm text-ink-soft">{b}</p>
              {k < 2 && (
                <span className="absolute -right-3 top-2 hidden text-ink-faint sm:block">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-ink-faint">
          Prueba {site.trialDays} días sin tarjeta.
        </p>
      </section>

      <Cierre />
    </main>
  );
}
