"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { SectionHead } from "./ui";

const faqs = [
  {
    q: "¿Mis clientes necesitan crear una cuenta para reservar?",
    a: "No. Reservan con su nombre y teléfono desde tu enlace. Si quieren, pueden crear una cuenta para ver sus citas y reservar más rápido la próxima vez.",
  },
  {
    q: "¿Cómo funciona la prueba gratis?",
    a: `Tienes ${site.trialDays} días con todas las funciones del plan que elijas. No te pedimos tarjeta. Al terminar decides si te quedas.`,
  },
  {
    q: "¿Qué es el plan de por vida?",
    a: `Es una oferta para los primeros ${site.foundersSpots} negocios. Pagas una sola vez y usas tu plan mientras Gestaly exista, sin mensualidades. Aplica para negocios de una sucursal, con uno o varios profesionales. Si en el futuro agregamos funciones premium o servicios con costo por uso, podrían cobrarse aparte.`,
  },
  {
    q: "¿Puedo empezar solo con la agenda y agregar cobro después?",
    a: "Sí. Empiezas con el plan que necesitas hoy y subes a Agenda y Cobro o a Completo cuando quieras. Tus citas, clientes e historial se quedan igual.",
  },
  {
    q: "¿Puedo cancelar cuando quiera?",
    a: "Sí. Cancelas desde tu cuenta en cualquier momento, sin llamadas ni penalizaciones. Tu plan sigue activo hasta el final del periodo que ya pagaste.",
  },
  {
    q: "¿Puedo pasar los clientes que ya tengo?",
    a: "Sí. Subes tu lista desde un archivo de Excel y Gestaly la acomoda con nombre, teléfono y notas.",
  },
  {
    q: "¿Cómo pago?",
    a: "Con tarjeta de crédito o débito y los demás métodos de pago que Stripe ofrece en México. Los pagos se procesan de forma segura con Stripe.",
  },
  {
    q: "¿Cobran comisión por cita o por cliente nuevo?",
    a: "No. Pagas el precio de tu plan y nada más, sin importar cuántas citas recibas.",
  },
  {
    q: "¿Puedo cambiar de plan después?",
    a: "Sí. Subes o bajas de plan cuando lo necesites y el cobro se ajusta en tu siguiente pago.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="preguntas" className="border-t border-line">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-28 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
        <SectionHead
          eyebrow="Preguntas frecuentes"
          title="Lo que nos preguntan antes de empezar"
          lead={
            <>
              ¿Te quedó alguna duda? Escríbenos a{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-medium text-accent-strong underline-offset-4 hover:underline"
              >
                {site.email}
              </a>
            </>
          }
        />
        <div className="space-y-2">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? "border-line-strong bg-white shadow-[0_12px_30px_-20px_rgba(11,12,13,0.35)]"
                    : "border-line hover:bg-surface"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 px-5 py-4 text-left text-base font-medium tracking-normal"
                  >
                    {f.q}
                    <span
                      aria-hidden="true"
                      className={`grid size-7 shrink-0 place-items-center rounded-full border font-mono text-sm transition-all duration-300 ${
                        isOpen ? "rotate-45 border-ink bg-ink text-white" : "border-line-strong text-ink-soft"
                      }`}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-${i}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[60ch] px-5 pb-5 text-ink-soft">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
