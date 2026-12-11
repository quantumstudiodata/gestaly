"use client";

import { Efectos } from "./Efectos";
import { Hero } from "./Hero";
import { Barra } from "./Landing";
import { VisualAbanico, VisualColumnas, VisualFlujo, VisualVentana } from "./PortadaVisuales";

const OPCIONES = [
  { id: "a", t: "Opción A. Abanico de celulares", V: VisualAbanico },
  { id: "b", t: "Opción B. Ventana grande con pestañas", V: VisualVentana },
  { id: "c", t: "Opción C. Del cliente a tu agenda", V: VisualFlujo },
  { id: "d", t: "Opción D. Columnas de pantallas en movimiento", V: VisualColumnas },
];

export function PropuestasPortada() {
  return (
    <main className="espejo pb-24">
      <Efectos />
      <Barra />
      {OPCIONES.map(({ id, t, V }) => (
        <section key={id} id={id} className="overflow-hidden border-b border-black/[0.06] py-14">
          <div className="e-wrap">
            <p className="lab mb-6">{t}</p>
          </div>
          <Hero visual={<V />} />
        </section>
      ))}
    </main>
  );
}
