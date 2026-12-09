"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { Isotipo, Logotipo } from "./brand";
import { ProductTour } from "./ProductTour";
import { Arrow, Button, Eyebrow, Reveal, SectionHead, SpotCard, useInView } from "./ui";

const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";

function Brand() {
  return (
    <span className="flex items-center gap-2.5 text-ink">
      <Isotipo className="h-7 w-auto" />
      <Logotipo className="h-4 w-auto" />
    </span>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-line bg-white/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className={`${wrap} flex h-16 items-center justify-between`}>
        <Link href="/" aria-label="Gestaly, inicio">
          <Brand />
        </Link>
        <nav className="hidden items-center gap-1 text-sm text-ink-soft md:flex" aria-label="Principal">
          {[
            ["#producto", "Producto"],
            ["#modulos", "Módulos"],
            ["#precios", "Precios"],
            ["#preguntas", "Preguntas"],
          ].map(([h, l]) => (
            <a key={h} href={h} className="rounded-full px-3.5 py-2 transition-colors hover:bg-surface hover:text-ink">
              {l}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="#entrar"
            className="hidden rounded-full px-3.5 py-2 text-sm text-ink-soft hover:text-ink sm:block"
          >
            Entrar
          </Link>
          <Button href={site.signupUrl} className="h-9 px-4 text-sm">
            Prueba gratis
          </Button>
        </div>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,#000_30%,transparent_75%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-[-240px] h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]"
        aria-hidden="true"
      />
      <div className={`${wrap} relative pb-24 pt-16 text-center sm:pt-24`}>
        <Reveal>
          <a
            href="#precios"
            className="group inline-flex items-center gap-2 rounded-full border border-line-strong bg-white py-1 pl-1 pr-3 text-sm text-ink-soft shadow-sm transition-colors hover:text-ink"
          >
            <span className="rounded-full bg-lime px-2 py-0.5 font-mono text-[11px] font-semibold text-black">
              NUEVO
            </span>
            Plan de por vida para los primeros {site.foundersSpots} negocios
            <Arrow />
          </a>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="mx-auto mt-8 max-w-4xl text-[44px] font-semibold leading-[0.98] sm:text-7xl">
            Todo tu negocio, en <span className="text-gradient">un solo sistema</span>.
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-soft sm:text-xl">
            Reservas en línea, agenda, cobro y analítica para barberías, salones y profesionales independientes. Deja de
            perseguir clientes por WhatsApp y de cuadrar la caja en una libreta.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button href={site.signupUrl}>
              Empieza gratis {site.trialDays} días <Arrow />
            </Button>
            <Button href="#producto" variant="ghost">
              Pruébalo aquí abajo
            </Button>
          </div>
          <p className="mt-4 font-mono text-xs text-ink-faint">Sin tarjeta. Cancela cuando quieras.</p>
        </Reveal>

        <Reveal delay={320} className="mt-16 text-left">
          <div id="producto" className="scroll-mt-24">
            <ProductTour />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const audience = [
  "Barberías",
  "Salones de belleza",
  "Uñas",
  "Pestañas y cejas",
  "Spas",
  "Estudios de tatuaje",
  "Masajes",
  "Independientes",
];

export function Marquee() {
  const row = [...audience, ...audience];
  return (
    <section className="border-y border-line bg-surface/60 py-6" aria-label="Para quién es">
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <ul className="flex w-max animate-marquee gap-12 whitespace-nowrap">
          {row.map((a, i) => (
            <li key={i} className="flex items-center gap-12 text-lg text-ink-soft" aria-hidden={i >= audience.length}>
              {a}
              <Isotipo className="h-3.5 w-auto text-ink/20" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ImportVisual() {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const rows = ["Ana López", "Carlos Ruiz", "Fer Díaz", "Pau Méndez"];
  return (
    <div ref={ref} className="mt-6 flex items-center gap-3">
      <div className="rounded-xl border border-line bg-white px-3 py-4 text-center">
        <p className="font-mono text-[11px] font-semibold text-lime-strong">.xlsx</p>
        <p className="mt-1 text-xs text-ink-faint">clientes</p>
      </div>
      <div className="h-px flex-1 bg-gradient-to-r from-lime-strong/50 to-accent" />
      <ul className="w-40 space-y-1.5">
        {rows.map((r, i) => (
          <li
            key={r}
            className="rounded-lg border border-line bg-white px-2.5 py-1.5 text-xs transition-all duration-500"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "none" : "translateX(-12px)",
              transitionDelay: `${i * 160}ms`,
            }}
          >
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}

function BarsVisual() {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const bars = [38, 52, 46, 64, 58, 92, 74];
  const days = ["L", "M", "M", "J", "V", "S", "D"];
  return (
    <div ref={ref} className="mt-6 flex h-32 items-end gap-2">
      {bars.map((h, i) => (
        <div key={i} className="flex h-full flex-1 flex-col items-center gap-1.5">
          <div className="flex w-full flex-1 items-end">
            <div
              className={`w-full rounded-md transition-[height] duration-700 ease-out ${
                i === 5 ? "bg-gradient-to-t from-accent-strong to-accent" : "bg-ink/10"
              }`}
              style={{ height: inView ? `${h}%` : "4%", transitionDelay: `${i * 70}ms` }}
            />
          </div>
          <span className="font-mono text-[10px] text-ink-faint">{days[i]}</span>
        </div>
      ))}
    </div>
  );
}

function CajaVisual() {
  const rows = [
    ["Efectivo", "$2,340"],
    ["Tarjeta", "$4,180"],
    ["Transferencia", "$1,250"],
  ];
  return (
    <div className="mt-6 rounded-2xl border border-line bg-white p-4">
      <div className="flex items-baseline justify-between">
        <p className="text-xs text-ink-soft">Corte de caja de hoy</p>
        <p className="font-mono text-lg font-semibold">$7,770</p>
      </div>
      <ul className="mt-3 divide-y divide-line text-sm">
        {rows.map(([m, v]) => (
          <li key={m} className="flex justify-between py-2">
            <span className="text-ink-soft">{m}</span>
            <span className="font-mono">{v}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ReminderVisual() {
  return (
    <div className="mt-6 space-y-2">
      <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-line bg-white p-3 text-sm">
        Hola Diego, te esperamos mañana a las 10:00 para tu corte con Luis.
        <div className="mt-2 flex gap-2">
          <span className="rounded-md bg-ink px-2.5 py-1 text-xs font-semibold text-white">Confirmar</span>
          <span className="rounded-md border border-line-strong px-2.5 py-1 text-xs">Cambiar hora</span>
        </div>
      </div>
      <div className="ml-auto w-fit rounded-2xl rounded-tr-sm bg-accent-soft px-3 py-2 text-sm text-accent-strong">
        Confirmo ✓
      </div>
    </div>
  );
}

function ModuleTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-white px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-soft">
      {children}
    </span>
  );
}

function CardHead({ eyebrow, tag }: { eyebrow: string; tag: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <Eyebrow>{eyebrow}</Eyebrow>
      <ModuleTag>{tag}</ModuleTag>
    </div>
  );
}

export function Modules() {
  const reminderText = site.reminders
    ? `Un aviso por ${site.reminders} antes de cada cita, con botón para confirmar o cambiar la hora.`
    : "Un aviso antes de cada cita, con botón para confirmar o cambiar la hora.";
  return (
    <section id="modulos" className={`${wrap} py-28`}>
      <SectionHead
        eyebrow="Módulos"
        title={
          <>
            Un sistema completo. <span className="text-ink-faint">Usa solo lo que necesitas.</span>
          </>
        }
        lead="Empieza con la agenda y suma cobro y analítica cuando tu negocio lo pida. Todo vive en el mismo lugar y se conecta solo."
      />

      <div className="mt-14 grid gap-4 md:grid-cols-6">
        <Reveal className="md:col-span-4">
          <SpotCard className="h-full p-7">
            <CardHead eyebrow="Reservas en línea" tag="Todos los planes" />
            <h3 className="mt-3 text-2xl font-semibold">Tu enlace reserva por ti, a cualquier hora</h3>
            <p className="mt-2 max-w-md text-ink-soft">
              Tus clientes eligen servicio, profesional y horario. No necesitan crear cuenta, aunque pueden hacerlo si
              quieren.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 font-mono text-xs">
              {["Instagram", "Google Maps", "Estado de WhatsApp", "Código QR"].map((t) => (
                <span key={t} className="rounded-full border border-line bg-white px-3 py-1.5 text-ink-soft">
                  {t}
                </span>
              ))}
            </div>
          </SpotCard>
        </Reveal>

        <Reveal className="md:col-span-2" delay={80}>
          <SpotCard className="flex h-full flex-col justify-between p-7">
            <div>
              <Eyebrow>Sin comisiones</Eyebrow>
              <h3 className="mt-3 text-2xl font-semibold">$0 por cita</h3>
              <p className="mt-2 text-ink-soft">Pagas tu plan. No cobramos por reserva ni por cliente nuevo.</p>
            </div>
            <p className="text-gradient mt-6 font-mono text-6xl font-semibold">0%</p>
          </SpotCard>
        </Reveal>

        <Reveal className="md:col-span-3">
          <SpotCard className="h-full p-7">
            <CardHead eyebrow="Agenda" tag="Todos los planes" />
            <h3 className="mt-3 text-2xl font-semibold">Menos sillas vacías</h3>
            <p className="mt-2 text-ink-soft">{reminderText}</p>
            <ReminderVisual />
          </SpotCard>
        </Reveal>

        <Reveal className="md:col-span-3" delay={80}>
          <SpotCard className="h-full p-7">
            <CardHead eyebrow="Cobro" tag="Agenda y Cobro" />
            <h3 className="mt-3 text-2xl font-semibold">Cobra servicios y productos</h3>
            <p className="mt-2 text-ink-soft">
              En efectivo, tarjeta o transferencia. Al cerrar el día, tu corte de caja ya está hecho.
            </p>
            <CajaVisual />
          </SpotCard>
        </Reveal>

        <Reveal className="md:col-span-3">
          <SpotCard className="h-full p-7">
            <CardHead eyebrow="Analítica" tag="Completo" />
            <h3 className="mt-3 text-2xl font-semibold">Sabes qué funciona y cuándo contratar</h3>
            <p className="mt-2 text-ink-soft">Ingresos, ocupación, ticket promedio y rendimiento por profesional.</p>
            <BarsVisual />
          </SpotCard>
        </Reveal>

        <Reveal className="md:col-span-3" delay={80}>
          <SpotCard className="h-full p-7">
            <CardHead eyebrow="Clientes" tag="Todos los planes" />
            <h3 className="mt-3 text-2xl font-semibold">Trae tu lista desde Excel</h3>
            <p className="mt-2 text-ink-soft">
              Visitas, compras y notas de cada cliente en su ficha. Importas tu archivo y listo.
            </p>
            <ImportVisual />
          </SpotCard>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  min,
  max,
  step,
  onChange,
  show,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (n: number) => void;
  show: string;
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between text-sm">
        <span className="text-ink-soft">{label}</span>
        <span className="font-mono font-medium">{show}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full"
      />
    </label>
  );
}

export function Calculator() {
  const [perWeek, setPerWeek] = useState(60);
  const [ticket, setTicket] = useState(200);
  const [noShow, setNoShow] = useState(10);
  const lost = Math.round(perWeek * 4.33 * (noShow / 100) * ticket);
  const fmt = (n: number) =>
    new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(n);

  return (
    <section id="calculadora" className="border-y border-line bg-surface py-28">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
        <SectionHead
          eyebrow="Calculadora"
          title="¿Cuánto te cuestan las citas que no llegan?"
          lead="Mueve los valores con los datos de tu negocio. El cálculo es tuyo, no un promedio inventado."
        />
        <Reveal>
          <div className="ring-gradient rounded-3xl bg-white p-7 shadow-[0_30px_60px_-40px_rgba(11,12,13,0.35)]">
            <div className="space-y-7">
              <Field
                label="Citas por semana"
                value={perWeek}
                min={10}
                max={300}
                step={5}
                onChange={setPerWeek}
                show={`${perWeek}`}
              />
              <Field
                label="Precio promedio por cita"
                value={ticket}
                min={50}
                max={1500}
                step={10}
                onChange={setTicket}
                show={fmt(ticket)}
              />
              <Field
                label="Clientes que no llegan"
                value={noShow}
                min={0}
                max={40}
                step={1}
                onChange={setNoShow}
                show={`${noShow}%`}
              />
            </div>
            <div className="mt-8 rounded-2xl bg-ink p-5 text-white">
              <p className="text-sm text-white/60">Dinero que se va al mes</p>
              <p className="mt-1 font-mono text-5xl font-semibold tabular-nums text-lime">{fmt(lost)}</p>
              <p className="mt-2 text-xs text-white/50">
                Citas por semana por 4.33 semanas, por el porcentaje que no llega, por el precio promedio.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const steps = [
  {
    title: "Crea tu cuenta",
    text: "Agrega tus servicios, precios, horarios y a tu equipo. Si ya tienes clientes en Excel, los importas.",
  },
  { title: "Comparte tu enlace", text: "Ponlo en tu Instagram, tu perfil de Google y tu estado de WhatsApp." },
  {
    title: "Atiende, cobra y mide",
    text: "Las citas llegan solas, cobras desde el mismo sistema y ves cómo va tu negocio.",
  },
];

export function Steps() {
  const { ref, inView } = useInView<HTMLOListElement>(0.3);
  return (
    <section className={`${wrap} py-28`}>
      <SectionHead eyebrow="Cómo funciona" title="Listo en una tarde, sin instalar nada" />
      <ol ref={ref} className="relative mt-14 grid gap-10 md:grid-cols-3">
        <div className="absolute left-0 right-0 top-[19px] hidden h-px bg-line md:block" aria-hidden="true">
          <div
            className="h-full bg-gradient-to-r from-accent-strong to-accent transition-[width] duration-[1400ms] ease-out"
            style={{ width: inView ? "100%" : "0%" }}
          />
        </div>
        {steps.map((s, i) => (
          <li key={s.title} className="relative">
            <span
              className={`relative grid size-10 place-items-center rounded-full border font-mono text-sm transition-all duration-500 ${
                inView ? "border-ink bg-ink text-white" : "border-line-strong bg-white text-ink-faint"
              }`}
              style={{ transitionDelay: `${i * 450}ms` }}
            >
              0{i + 1}
            </span>
            <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
            <p className="mt-2 text-ink-soft">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Story() {
  return (
    <section className={`${wrap} pb-28`}>
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-8 sm:p-14">
          <Isotipo className="pointer-events-none absolute -right-10 -top-10 h-[360px] w-auto text-ink/[0.04]" />
          <Eyebrow>Nuestra historia</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.05] sm:text-5xl">
            Nació en una barbería real, no en una sala de juntas.
          </h2>
          <div className="mt-8 grid max-w-4xl gap-6 text-lg text-ink-soft md:grid-cols-2">
            <p>
              Gestaly empezó como el sistema interno de Crabs Barbershop. La agenda vivía en el celular, los cobros en
              una libreta y nadie sabía bien cómo iba el mes.
            </p>
            <p>
              Lo construimos para que los clientes reservaran solos, cada cobro quedara registrado y los números
              estuvieran siempre a la vista. Funcionó tan bien que decidimos abrirlo para cualquier negocio.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function FinalCta() {
  return (
    <section id="empezar" className={`${wrap} pb-28`}>
      <Reveal>
        <div className="relative overflow-hidden rounded-[32px] border border-line bg-surface px-8 py-20 text-center sm:px-16">
          <div
            className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_70%)]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[100px]"
            aria-hidden="true"
          />
          <div className="relative">
            <Isotipo className="mx-auto h-14 w-auto" />
            <h2 className="mx-auto mt-8 max-w-2xl text-4xl font-semibold leading-[1.02] sm:text-6xl">
              Tu negocio en orden, desde hoy.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-ink-soft">
              Pruébalo {site.trialDays} días gratis. Sin tarjeta y sin compromiso.
            </p>
            <div className="mt-9 flex justify-center">
              <Button href={site.signupUrl} className="h-12 px-7">
                Crear mi cuenta gratis <Arrow />
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const col = "font-mono text-xs uppercase tracking-[0.16em] text-ink-faint";
  return (
    <footer className="border-t border-line">
      <div className={`${wrap} flex flex-col gap-10 py-14 md:flex-row md:justify-between`}>
        <div className="max-w-xs">
          <Brand />
          <p className="mt-4 text-sm text-ink-soft">
            Reservas, agenda, cobro y analítica para barberías, salones y profesionales independientes.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-3">
          <div>
            <p className={col}>Producto</p>
            <ul className="mt-4 space-y-2.5 text-ink-soft">
              <li>
                <a href="#modulos" className="hover:text-ink">
                  Módulos
                </a>
              </li>
              <li>
                <a href="#precios" className="hover:text-ink">
                  Precios
                </a>
              </li>
              <li>
                <a href="#preguntas" className="hover:text-ink">
                  Preguntas
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className={col}>Contacto</p>
            <ul className="mt-4 space-y-2.5 text-ink-soft">
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-ink">
                  {site.email}
                </a>
              </li>
              {site.whatsapp && (
                <li>
                  <a href={`https://wa.me/${site.whatsapp}`} className="hover:text-ink">
                    WhatsApp
                  </a>
                </li>
              )}
            </ul>
          </div>
          <div>
            <p className={col}>Legal</p>
            <ul className="mt-4 space-y-2.5 text-ink-soft">
              <li>
                <Link href="#terminos" className="hover:text-ink">
                  Términos
                </Link>
              </li>
              <li>
                <Link href="#privacidad" className="hover:text-ink">
                  Privacidad
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className={`${wrap} flex justify-between border-t border-line py-6 font-mono text-xs text-ink-faint`}>
        <span>© {year} Gestaly</span>
        <span>Hecho en México</span>
      </div>
    </footer>
  );
}
