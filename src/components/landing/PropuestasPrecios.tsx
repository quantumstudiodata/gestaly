"use client";

import { Efectos } from "./Efectos";
import { Barra } from "./Landing";
import { Comparador, PreciosA, PreciosB, PreciosC } from "./Precios";

const OPCIONES = [
  { id: "a", t: "Opción A. Un interruptor", d: "Una sola tarjeta: eliges si trabajas solo o con equipo, y el precio cambia ahí mismo.", C: PreciosA },
  { id: "b", t: "Opción B. Dos tarjetas (la que está en la página)", d: "Los dos planes lado a lado y abajo todo lo que incluyen.", C: PreciosB },
  { id: "c", t: "Opción C. Deslizador de personas", d: "Mueves cuántas personas son y ves el precio. Deja claro que el equipo no cuesta más.", C: PreciosC },
];

export function PropuestasPrecios() {
  return (
    <main className="espejo pb-24">
      <Efectos />
      <Barra />
      <div className="e-wrap pt-12">
        <span className="lab">Propuestas</span>
        <h1 className="display mt-3 text-[48px] sm:text-[64px]">Diseños para la sección de precios</h1>
        <p className="muted mt-3 max-w-2xl">Los mismos dos planes en tres presentaciones. El comparador va debajo de cualquiera de las tres.</p>
        {OPCIONES.map(({ id, t, d, C }) => (
          <section key={id} className="mt-16">
            <p className="titulo">{t}</p>
            <p className="muted mt-1 mb-6">{d}</p>
            <C />
          </section>
        ))}
        <section className="mt-16">
          <p className="titulo">Comparador</p>
          <p className="muted mt-1 mb-6">Precio contra otras marcas según cuántas personas son.</p>
          <Comparador />
        </section>
      </div>
    </main>
  );
}
