"use client";

// Propuesta E: Recorrido. Un capítulo por pantalla con la pantalla real, grande y usable.

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { Cabecera, Cierre, wrap } from "./comun";
import { PAGINAS } from "./paginas";
import { AppShell, PantallaApp } from "./pantallas";

export default function PropuestaE() {
  const [activa, setActiva] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach(
          (e) =>
            e.isIntersecting &&
            setActiva(Number((e.target as HTMLElement).dataset.i)),
        ),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <main className="overflow-x-clip bg-white">
      <Cabecera links={PAGINAS.map((p) => [`#${p.id}`, p.nombre])} />

      <section className="bg-grid relative border-b border-line pb-16 pt-20 text-center">
        <div className={wrap}>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-strong">
            Sistema para barberías y salones
          </p>
          <h1 className="mx-auto mt-5 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl">
            Cuatro pantallas.{" "}
            <span className="text-gradient">Todo tu negocio.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-ink-soft">
            Agenda para tus citas, Cobro para tus ventas, Movimientos para cada
            peso y Analítica para saber cómo vas.
          </p>
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-2 sm:grid-cols-4">
            {PAGINAS.map((p, i) => (
              <a
                key={p.id}
                href={`#${p.id}`}
                className="group rounded-2xl border border-line bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-accent"
              >
                <span className="font-mono text-[11px] text-ink-faint">
                  0{i + 1}
                </span>
                <span className="mt-6 block text-lg font-semibold">
                  {p.nombre}
                </span>
                <span className="text-xs text-ink-soft group-hover:text-accent-strong">
                  Ver pantalla ↓
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="sticky top-14 z-30 border-b border-line bg-white/90 backdrop-blur">
        <div className={`${wrap} no-scrollbar flex gap-1 overflow-x-auto py-2`}>
          {PAGINAS.map((p, i) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              className={`flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-sm transition ${activa === i ? "bg-ink text-white" : "text-ink-soft hover:bg-surface"}`}
            >
              <span className="font-mono text-[10px] opacity-60">0{i + 1}</span>
              {p.nombre}
            </a>
          ))}
          <div className="ml-auto hidden items-center gap-2 pl-4 sm:flex">
            <div className="h-1 w-32 rounded-full bg-surface">
              <div
                className="h-1 rounded-full bg-accent transition-all duration-500"
                style={{ width: `${((activa + 1) / 4) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {PAGINAS.map((p, i) => (
        <section
          key={p.id}
          id={p.id}
          data-i={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={`scroll-mt-28 border-b border-line py-20 sm:py-28 ${i % 2 ? "bg-surface" : ""}`}
        >
          <div className={wrap}>
            <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-strong">
                  0{i + 1} {p.nombre}
                </p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                  {p.titulo}
                </h2>
                <p className="mt-4 max-w-md text-lg text-ink-soft">{p.texto}</p>
              </div>
              <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {p.puntos.map((x) => (
                  <li
                    key={x}
                    className="flex gap-2.5 border-t border-line pt-3 text-sm"
                  >
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-12">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="rounded-full bg-accent-soft px-3 py-1 font-medium text-accent-strong">
                  Pruébala: {p.prueba.toLowerCase()}
                </span>
                <span className="text-ink-faint">{p.plan}</span>
              </div>
              <AppShell activa={p.id}>
                <PantallaApp p={p.id} />
              </AppShell>
            </div>
          </div>
        </section>
      ))}

      <section className="border-b border-line bg-ink py-20 text-white">
        <div
          className={`${wrap} grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-center`}
        >
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Las cuatro se hablan entre sí.
          </h2>
          <ol className="grid gap-4 text-white/75 sm:grid-cols-2">
            <li>La cita de la Agenda pasa a Cobro con un toque.</li>
            <li>La venta cobrada aparece al instante en Movimientos.</li>
            <li>El corte de caja reparte comisiones y queda en Movimientos.</li>
            <li>Todo eso alimenta la Analítica, sin capturar dos veces.</li>
          </ol>
        </div>
      </section>

      <p className="sr-only">Prueba de {site.trialDays} días.</p>
      <Cierre />
    </main>
  );
}
