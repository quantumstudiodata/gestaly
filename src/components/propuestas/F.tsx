"use client";

// Propuesta F: Un día en el negocio. Al bajar avanza el reloj y cambia la pantalla.

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { Cabecera, Cierre, wrap } from "./comun";
import { PAGINAS } from "./paginas";
import { AppShell, PantallaApp } from "./pantallas";

export default function PropuestaF() {
  const [i, setI] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach(
          (e) =>
            e.isIntersecting &&
            setI(Number((e.target as HTMLElement).dataset.i)),
        ),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);
  const p = PAGINAS[i];

  return (
    <main className="overflow-x-clip bg-white">
      <Cabecera
        links={[
          ["#dia", "Un día"],
          ["#pantallas", "Pantallas"],
        ]}
      />

      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(124,92,255,0.18),transparent)]" />
        <div className={`${wrap} relative py-24 sm:py-32`}>
          <p className="font-mono text-sm text-accent-strong">9:00 a 21:00</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl">
            Un día en tu negocio, <br className="hidden sm:block" />
            con Gestaly.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-soft">
            Baja y recorre el día: la agenda en la mañana, el cobro con cada
            cliente, cada movimiento de la caja y, al cerrar, cómo te fue.
          </p>
          <div className="mt-10 flex items-center gap-0">
            {PAGINAS.map((x, k) => (
              <div key={x.id} className="flex items-center">
                <a
                  href={`#paso-${k}`}
                  className="rounded-full border border-line bg-white px-3 py-1.5 font-mono text-xs hover:border-accent"
                >
                  {x.hora}
                </a>
                {k < 3 && <span className="h-px w-6 bg-line-strong sm:w-14" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="dia" className="relative">
        <div
          className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]`}
        >
          <div>
            {PAGINAS.map((x, k) => (
              <div
                key={x.id}
                id={`paso-${k}`}
                data-i={k}
                ref={(el) => {
                  refs.current[k] = el;
                }}
                className="flex min-h-[85vh] scroll-mt-20 flex-col justify-center py-16"
              >
                <p
                  className={`font-mono text-6xl font-medium tracking-tight transition-colors sm:text-7xl ${i === k ? "text-accent-strong" : "text-ink/15"}`}
                >
                  {x.hora}
                </p>
                <p className="mt-4 text-sm text-ink-soft">{x.momento}</p>
                <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
                  <span className="text-ink-faint">{x.nombre}.</span> {x.titulo}
                </h2>
                <ul className="mt-6 space-y-2.5">
                  {x.puntos.map((t) => (
                    <li key={t} className="flex gap-2.5 text-[15px]">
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
                <p className="mt-5 text-xs text-ink-faint">{x.plan}</p>
                <div className="mt-8 lg:hidden">
                  <AppShell activa={x.id}>
                    <PantallaApp p={x.id} />
                  </AppShell>
                </div>
              </div>
            ))}
          </div>
          <div className="hidden lg:block">
            <div className="sticky top-16 py-8">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-accent" />
                  </span>
                  <span className="font-mono">{p.hora}</span>
                  <span className="text-ink-soft">{p.nombre}</span>
                </div>
                <span className="text-xs text-ink-faint">{p.prueba}</span>
              </div>
              <div
                key={p.id}
                className="relative max-h-[calc(100vh-150px)] animate-[slide-in_.45s_ease] overflow-hidden rounded-2xl [mask-image:linear-gradient(to_bottom,black_88%,transparent)]"
              >
                <AppShell activa={p.id}>
                  <PantallaApp p={p.id} />
                </AppShell>
              </div>
              <div className="mt-4 flex gap-1.5">
                {PAGINAS.map((x, k) => (
                  <span
                    key={x.id}
                    className={`h-1 flex-1 rounded-full transition-colors ${k <= i ? "bg-accent" : "bg-line"}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pantallas" className="border-y border-line bg-surface py-20">
        <div className={wrap}>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Lo que pasó hoy, en cuatro pantallas.
          </h2>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PAGINAS.map((x) => (
              <a
                key={x.id}
                href={`#paso-${PAGINAS.indexOf(x)}`}
                className="rounded-2xl border border-line bg-white p-5 transition hover:border-accent"
              >
                <p className="font-mono text-xs text-ink-faint">{x.hora}</p>
                <p className="mt-8 text-xl font-semibold">{x.nombre}</p>
                <p className="mt-1 text-sm text-ink-soft">{x.texto}</p>
              </a>
            ))}
          </div>
          <p className="mt-6 text-xs text-ink-faint">
            Nombres y montos de ejemplo. Prueba {site.trialDays} días con los
            tuyos.
          </p>
        </div>
      </section>

      <Cierre />
    </main>
  );
}
