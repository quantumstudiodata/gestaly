import { site } from "@/lib/site";
import { SectionHead } from "./ui";

const faqs = [
  {
    q: "¿Mis clientes necesitan crear una cuenta para reservar?",
    a: "No. Reservan con su nombre y teléfono desde tu enlace. Si quieren, pueden crear una cuenta para ver sus citas y reservar más rápido la próxima vez.",
  },
  {
    q: `¿Cómo funciona la prueba gratis?`,
    a: `Tienes ${site.trialDays} días con todas las funciones del plan que elijas. No te pedimos tarjeta. Al terminar decides si te quedas.`,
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
    q: "¿Cómo pago la suscripción?",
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
  return (
    <section id="preguntas" className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <SectionHead
          eyebrow="Preguntas frecuentes"
          title="Lo que nos preguntan antes de empezar"
          lead={`¿Te quedó alguna duda? Escríbenos a ${site.email}.`}
        />
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium">
                {f.q}
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-ink-soft transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[60ch] text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
