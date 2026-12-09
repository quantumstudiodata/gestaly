"use client";

import { useState } from "react";
import { type Billing, mxn, plans, site } from "@/lib/site";
import { AnimatedNumber, Button, Check, Reveal, SectionHead, SpotCard } from "./ui";

const options: { v: Billing; label: string; tag?: string }[] = [
  { v: "monthly", label: "Mensual" },
  { v: "yearly", label: "Anual", tag: "2 meses gratis" },
  { v: "lifetime", label: "De por vida", tag: "Fundadores" },
];

export function Pricing() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const lifetime = billing === "lifetime";

  return (
    <section id="precios" className="relative overflow-hidden py-28">
      <div
        className="pointer-events-none absolute left-1/2 top-40 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHead
          center
          eyebrow="Precios"
          title="Un precio fijo, sin comisiones por cita"
          lead="No cobramos por reserva ni por cliente nuevo. Pagas tu plan y ya."
        />

        <div className="mt-10 flex justify-center">
          <div
            role="radiogroup"
            aria-label="Forma de pago"
            className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-line bg-surface p-1 text-sm"
          >
            {options.map((o) => (
              <button
                key={o.v}
                type="button"
                role="radio"
                aria-checked={billing === o.v}
                onClick={() => setBilling(o.v)}
                className={`flex items-center gap-2 rounded-full px-4 py-2 font-medium transition-all duration-200 ${
                  billing === o.v ? "bg-ink text-bg" : "text-ink-soft hover:text-ink"
                }`}
              >
                {o.label}
                {o.tag && (
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                      billing === o.v
                        ? "bg-accent text-accent-ink"
                        : o.v === "lifetime"
                          ? "bg-lime/15 text-lime"
                          : "bg-accent-soft text-accent"
                    }`}
                  >
                    {o.tag}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {lifetime && (
          <div className="mx-auto mt-6 max-w-2xl animate-toast rounded-2xl border border-lime/30 bg-lime/[0.06] px-5 py-4 text-center text-sm">
            <p className="font-medium text-lime">Oferta de fundadores: un solo pago y es tuyo.</p>
            <p className="mt-1 text-ink-soft">
              Solo para los primeros {site.foundersSpots} negocios. Pagas una vez y usas tu plan mientras Gestaly
              exista, sin mensualidades.
            </p>
          </div>
        )}

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {plans.map((p, i) => {
            const unavailable = lifetime && p.lifetime === null;
            const amount =
              billing === "monthly" ? p.monthly : billing === "yearly" ? Math.round(p.yearly / 12) : (p.lifetime ?? 0);
            const note =
              billing === "monthly"
                ? "al mes, más IVA"
                : billing === "yearly"
                  ? `al mes, ${mxn(p.yearly)} al año, más IVA`
                  : "pago único, más IVA";
            return (
              <Reveal key={p.id} delay={i * 80}>
                <SpotCard
                  className={`relative flex h-full flex-col p-8 transition-opacity duration-300 ${
                    p.highlight ? "ring-gradient border-transparent bg-surface-2" : ""
                  } ${unavailable ? "opacity-50" : ""}`}
                >
                  {p.highlight && (
                    <span className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 font-mono text-[11px] font-semibold text-accent-ink">
                      EL MÁS ELEGIDO
                    </span>
                  )}
                  <h3 className="text-xl font-semibold">{p.name}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{p.tagline}</p>

                  {unavailable ? (
                    <div className="mt-6">
                      <p className="text-3xl font-semibold leading-[1.1]">No disponible</p>
                      <p className="mt-2 text-sm text-ink-soft">Este plan solo se ofrece mensual o anual.</p>
                    </div>
                  ) : (
                    <div className="mt-6">
                      <p className="text-5xl font-semibold tracking-tight">
                        <AnimatedNumber value={amount} format={mxn} />
                      </p>
                      <p className="mt-2 text-sm text-ink-soft">{note}</p>
                    </div>
                  )}

                  <Button
                    href={site.signupUrl}
                    variant={p.highlight ? "primary" : "ghost"}
                    className={`mt-7 w-full ${unavailable ? "pointer-events-none" : ""}`}
                  >
                    {lifetime ? "Quiero ser fundador" : `Probar ${site.trialDays} días gratis`}
                  </Button>

                  <ul className="mt-8 space-y-3 text-[15px]">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3">
                        <Check />
                        <span className="text-ink-soft">{f}</span>
                      </li>
                    ))}
                  </ul>
                </SpotCard>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-10 text-center font-mono text-xs text-ink-faint">
          Pagos seguros con Stripe. Cancela cuando quieras.
        </p>
      </div>
    </section>
  );
}
