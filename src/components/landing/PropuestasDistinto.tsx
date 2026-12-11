"use client";

import { OPCIONES_DISTINTO } from "./Distinto";
import { Efectos } from "./Efectos";
import { Barra } from "./Landing";

export function PropuestasDistinto() {
  return (
    <main className="espejo pb-24">
      <Efectos />
      <Barra />
      <div className="e-wrap pt-6">
        <nav className="flex flex-wrap gap-2 text-[13px]">
          {OPCIONES_DISTINTO.map(({ id, t }) => (
            <a key={id} href={`#${id}`} className="glass rounded-full px-3 py-1.5 font-semibold">
              {t.split(".")[0]}
            </a>
          ))}
        </nav>
      </div>
      {OPCIONES_DISTINTO.map(({ id, t, C }) => (
        <section key={id} id={id} className="scroll-mt-16 border-b border-black/[0.06] py-16 sm:py-24">
          <div className="e-wrap">
            <p className="lab mb-8 text-[#13171c]">{t}</p>
          </div>
          <C />
        </section>
      ))}
    </main>
  );
}
