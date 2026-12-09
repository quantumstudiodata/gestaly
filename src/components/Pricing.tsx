"use client";

import { useState } from "react";
import { mxn, plans, site } from "@/lib/site";
import { Button, Check, SectionHead } from "./ui";

export function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="precios" className="border-y border-line bg-muted/50 py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHead
          center
          eyebrow="Precios"
          title="Un precio fijo, sin comisiones por cita"
          lead="No cobramos por reserva ni por cliente nuevo. Pagas tu plan y ya."
        />

        <div className="mt-10 flex justify-center">
          <div role="radiogroup" aria-label="Periodo de pago" className="inline-flex rounded-full border border-line bg-surface p-1 text-sm">
            {[
              { v: false, label: "Mensual" },
              { v: true, label: "Anual, 2 meses gratis" },
            ].map((o) => (
              <button
                key={o.label}
                type="button"
                role="radio"
                aria-checked={yearly === o.v}
                onClick={() => setYearly(o.v)}
                className={`rounded-full px-4 py-2 font-medium transition-colors duration-150 ${
                  yearly === o.v ? "bg-primary text-primary-ink" : "text-ink-soft hover:text-ink"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {plans.map((p) => {
            const perMonth = yearly ? p.yearly / 12 : p.monthly;
            return (
              <article
                key={p.id}
                className={`relative flex flex-col rounded-3xl border bg-surface p-8 ${
                  p.highlight ? "border-primary ring-1 ring-primary" : "border-line"
                }`}
              >
                {p.highlight && (
                  <span className="absolute -top-3 left-8 rounded-full bg-amber px-3 py-1 text-xs font-semibold text-[#1e1b17]">
                    El más elegido
                  </span>
                )}
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-ink-soft">{p.tagline}</p>
                <p className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-5xl font-bold tabular-nums">{mxn(Math.round(perMonth))}</span>
                  <span className="text-ink-soft">al mes</span>
                </p>
                <p className="mt-1 h-5 text-sm text-ink-soft">
                  {yearly ? `${mxn(p.yearly)} al año, más IVA` : "Más IVA"}
                </p>
                <Button href={site.signupUrl} variant={p.highlight ? "primary" : "ghost"} className="mt-6 w-full">
                  Probar {site.trialDays} días gratis
                </Button>
                <ul className="mt-8 space-y-3 text-[15px]">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Check />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-ink-soft">
          Pagos seguros con Stripe. Cancela cuando quieras.
        </p>
      </div>
    </section>
  );
}
