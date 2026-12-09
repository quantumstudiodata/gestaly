"use client";

import { Fragment, useState } from "react";
import { type Billing, type Size, compare, mxn, plans, site, sizes, yearlyOf } from "@/lib/site";
import { AnimatedNumber, Button, Check, Reveal, SectionHead, SpotCard } from "./ui";

const billings: { v: Billing; label: string; tag?: string }[] = [
  { v: "monthly", label: "Mensual" },
  { v: "yearly", label: "Anual", tag: "2 meses gratis" },
  { v: "lifetime", label: "De por vida", tag: "Fundadores" },
];

function Segmented<T extends string>({
  value,
  onChange,
  options,
  ariaLabel,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { v: T; label: string; tag?: string }[];
  ariaLabel: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-line bg-surface p-1 text-sm"
    >
      {options.map((o) => (
        <button
          key={o.v}
          type="button"
          role="radio"
          aria-checked={value === o.v}
          onClick={() => onChange(o.v)}
          className={`flex items-center gap-2 rounded-full px-4 py-2 font-medium transition-all duration-200 ${
            value === o.v
              ? "bg-white text-ink shadow-[0_2px_10px_-2px_rgba(11,12,13,0.18)]"
              : "text-ink-soft hover:text-ink"
          }`}
        >
          {o.label}
          {o.tag && (
            <span
              className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                o.v === "lifetime" ? "bg-lime text-black" : "bg-accent-soft text-accent-strong"
              }`}
            >
              {o.tag}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

export function Pricing() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const [size, setSize] = useState<Size>("equipo");
  const lifetime = billing === "lifetime";
  const sizeInfo = sizes.find((s) => s.id === size)!;

  return (
    <section id="precios" className="relative overflow-hidden border-t border-line py-28">
      <div
        className="pointer-events-none absolute left-1/2 top-40 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHead
          center
          eyebrow="Precios"
          title="Elige según lo que buscas"
          lead="Paga por lo que usas y por el tamaño de tu equipo. Sin comisiones por cita."
        />

        <div className="mt-10 flex flex-col items-center gap-4">
          <div className="flex flex-col items-center gap-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">¿Quién va a usarlo?</p>
            <Segmented
              ariaLabel="Tamaño del negocio"
              value={size}
              onChange={setSize}
              options={sizes.map((s) => ({ v: s.id, label: s.label }))}
            />
            <p className="text-xs text-ink-soft">{sizeInfo.detail}</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">¿Cómo quieres pagar?</p>
            <Segmented ariaLabel="Forma de pago" value={billing} onChange={setBilling} options={billings} />
          </div>
        </div>

        {lifetime && (
          <div className="mx-auto mt-6 max-w-2xl animate-toast rounded-2xl border border-lime-strong/25 bg-lime/20 px-5 py-4 text-center text-sm">
            <p className="font-semibold">Oferta de fundadores: un solo pago y es tuyo.</p>
            <p className="mt-1 text-ink-soft">
              Solo para los primeros {site.foundersSpots} negocios. Pagas una vez y usas tu plan mientras Gestaly
              exista, sin mensualidades. Disponible para Solo yo y Mi equipo.
            </p>
          </div>
        )}

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {plans.map((p, i) => {
            const price = p.prices[size];
            const unavailable = lifetime && price.lifetime === null;
            const amount =
              billing === "monthly"
                ? price.monthly
                : billing === "yearly"
                  ? Math.round(yearlyOf(price.monthly) / 12)
                  : (price.lifetime ?? 0);
            const note =
              billing === "monthly"
                ? "al mes, más IVA"
                : billing === "yearly"
                  ? `al mes, ${mxn(yearlyOf(price.monthly))} al año, más IVA`
                  : "pago único, más IVA";
            return (
              <Reveal key={p.id} delay={i * 80}>
                <SpotCard
                  className={`relative flex h-full flex-col p-8 transition-opacity duration-300 ${
                    p.highlight
                      ? "ring-gradient border-transparent bg-white shadow-[0_40px_80px_-50px_rgba(91,59,230,0.6)]"
                      : "bg-white"
                  } ${unavailable ? "opacity-60" : ""}`}
                >
                  {p.highlight && (
                    <span className="absolute -top-3 left-8 rounded-full bg-ink px-3 py-1 font-mono text-[11px] font-semibold text-white">
                      EL MÁS ELEGIDO
                    </span>
                  )}
                  <h3 className="text-xl font-semibold">{p.name}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{p.tagline}</p>

                  {unavailable ? (
                    <div className="mt-6">
                      <p className="text-3xl font-semibold leading-[1.1]">No disponible</p>
                      <p className="mt-2 text-sm text-ink-soft">Para equipos grandes, paga mensual o anual.</p>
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

        <Reveal className="mt-16">
          <h3 className="text-center text-2xl font-semibold">Compara los planes</h3>
          <div className="mt-6 overflow-x-auto rounded-3xl border border-line bg-white">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="px-5 py-4 font-medium text-ink-soft">
                    Función
                  </th>
                  {plans.map((p) => (
                    <th key={p.id} scope="col" className="px-5 py-4 text-center font-semibold">
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compare.map((g) => (
                  <Fragment key={g.group}>
                    <tr className="bg-surface">
                      <th
                        colSpan={4}
                        scope="colgroup"
                        className="px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink-faint"
                      >
                        {g.group}
                      </th>
                    </tr>
                    {g.rows.map((r) => (
                      <tr key={r.label} className="border-t border-line">
                        <th scope="row" className="px-5 py-3 font-normal">
                          {r.label}
                        </th>
                        {r.in.map((v, i) => (
                          <td key={i} className="px-5 py-3 text-center">
                            {v ? (
                              <Check className="mx-auto mt-0" />
                            ) : (
                              <span className="text-ink-faint" aria-label="No incluido">
                                No
                              </span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <p className="mt-10 text-center font-mono text-xs text-ink-faint">
          Pagos seguros con Stripe. Cambia de plan o cancela cuando quieras. El cobro en línea de citas tiene la
          comisión de Stripe.
        </p>
      </div>
    </section>
  );
}
