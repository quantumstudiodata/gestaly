"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { SectionHead } from "./ui";

const faqs = [
  {
    q: "¿Qué plan me conviene?",
    a: "Si solo trabajas con citas, Agenda. Si además cobras en el local y quieres cerrar caja cada día, Caja. Si tienes equipo con comisiones o sueldos y quieres ver cuánto te queda de verdad, Completo.",
  },
  {
    q: "¿Mis clientes necesitan crear una cuenta para reservar?",
    a: "No. Reservan con su nombre y teléfono desde tu enlace. Pueden pagar la cita en línea o por transferencia, y cambiarla desde el enlace que reciben.",
  },
  {
    q: "¿Los recordatorios se mandan solos?",
    a: "Gestaly prepara cada aviso con la hora de la cita y el enlace para cambiarla. Tú lo mandas por WhatsApp con un toque, desde tu propio número.",
  },
  {
    q: "¿Cómo funciona la prueba gratis?",
    a: `Tienes ${site.trialDays} días con todas las funciones del plan que elijas. No te pedimos tarjeta. Al terminar decides si te quedas.`,
  },
  {
    q: "¿Qué es el plan de por vida?",
    a: `Es una oferta para los primeros ${site.foundersSpots} negocios. Pagas una sola vez y usas tu plan mientras Gestaly exista, sin mensualidades. Aplica para Solo yo y Mi equipo. Si en el futuro agregamos funciones premium o servicios con costo por uso, podrían cobrarse aparte.`,
  },
  {
    q: "¿Puedo empezar con Agenda y cambiar después?",
    a: "Sí. Subes a Caja o a Completo cuando quieras. Tus citas, ventas e historial se quedan igual.",
  },
  {
    q: "¿Mi contador puede entrar?",
    a: "Sí, en los planes Caja y Completo. Tiene su propio acceso para ver reportes y descargar a Excel ventas, gastos, cortes y pagos al equipo, sin poder cobrar ni cambiar nada.",
  },
  {
    q: "¿Puedo cancelar cuando quiera?",
    a: "Sí. Cancelas desde tu cuenta en cualquier momento, sin llamadas ni penalizaciones. Tu plan sigue activo hasta el final del periodo que ya pagaste.",
  },
  {
    q: "¿Cómo pago?",
    a: "Con tarjeta de crédito o débito y los demás métodos de pago que Stripe ofrece en México. No cobramos comisión por cita ni por cliente nuevo.",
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
            site.email ? (
              <>
                ¿Te quedó alguna duda? Escríbenos a{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="font-medium text-accent-strong underline-offset-4 hover:underline"
                >
                  {site.email}
                </a>
              </>
            ) : undefined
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
                        isOpen
                          ? "rotate-45 border-ink bg-ink text-white"
                          : "border-line-strong text-ink-soft"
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
                    <p className="max-w-[60ch] px-5 pb-5 text-ink-soft">
                      {f.a}
                    </p>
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
