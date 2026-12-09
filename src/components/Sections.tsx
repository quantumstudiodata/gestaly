"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { Isotipo, Logotipo } from "./brand";
import { BookingDemo } from "./BookingDemo";
import { Arrow, Button, Eyebrow, Reveal, SectionHead, SpotCard, useInView } from "./ui";

const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";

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
        scrolled ? "border-b border-line bg-bg/75 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className={`${wrap} flex h-16 items-center justify-between`}>
        <Link href="/" aria-label="Gestaly, inicio" className="flex items-center gap-2.5 text-ink">
          <Isotipo className="h-7 w-auto text-accent" />
          <Logotipo className="h-4 w-auto" />
        </Link>
        <nav className="hidden items-center gap-1 text-sm text-ink-soft md:flex" aria-label="Principal">
          {[
            ["#funciones", "Funciones"],
            ["#calculadora", "Calculadora"],
            ["#precios", "Precios"],
            ["#preguntas", "Preguntas"],
          ].map(([h, l]) => (
            <a key={h} href={h} className="rounded-full px-3.5 py-2 transition-colors hover:bg-white/5 hover:text-ink">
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
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_30%,transparent_75%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-[-260px] h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
        aria-hidden="true"
      />
      <div className={`${wrap} relative pb-20 pt-16 text-center sm:pt-24`}>
        <Reveal>
          <a
            href="#precios"
            className="group inline-flex items-center gap-2 rounded-full border border-line-strong bg-white/[0.03] py-1 pl-1 pr-3 text-sm text-ink-soft transition-colors hover:text-ink"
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
            Tu agenda llena, sin perseguir a nadie por <span className="text-gradient">WhatsApp</span>.
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-soft sm:text-xl">
            Tus clientes reservan solos desde tu enlace, reciben su recordatorio y tú ves tu agenda, tus clientes y tus
            ventas en un solo lugar.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button href={site.signupUrl}>
              Empieza gratis {site.trialDays} días <Arrow />
            </Button>
            <Button href="#demo" variant="ghost">
              Pruébalo aquí abajo
            </Button>
          </div>
          <p className="mt-4 font-mono text-xs text-ink-faint">Sin tarjeta. Cancela cuando quieras.</p>
        </Reveal>

        <Reveal delay={320} className="mt-16 text-left">
          <div id="demo" className="scroll-mt-24">
            <p className="mb-4 text-center font-mono text-xs text-ink-soft">
              Reserva una cita de prueba y mira cómo llega a la agenda
            </p>
            <BookingDemo />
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
    <section className="border-y border-line py-6" aria-label="Para quién es">
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <ul className="flex w-max animate-marquee gap-12 whitespace-nowrap">
          {row.map((a, i) => (
            <li key={i} className="flex items-center gap-12 text-lg text-ink-soft" aria-hidden={i >= audience.length}>
              {a}
              <Isotipo className="h-3.5 w-auto text-ink-faint" />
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
      <div className="rounded-xl border border-line bg-bg/60 px-3 py-4 text-center">
        <p className="font-mono text-[11px] text-lime">.xlsx</p>
        <p className="mt-1 text-xs text-ink-faint">clientes</p>
      </div>
      <div className="h-px flex-1 bg-gradient-to-r from-lime/60 to-accent/60" />
      <ul className="w-40 space-y-1.5">
        {rows.map((r, i) => (
          <li
            key={r}
            className="rounded-lg border border-line bg-white/[0.03] px-2.5 py-1.5 text-xs transition-all duration-500"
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
                i === 5 ? "bg-gradient-to-t from-accent to-lime" : "bg-white/12"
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

function ReminderVisual() {
  return (
    <div className="mt-6 space-y-2">
      <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-line bg-white/[0.04] p-3 text-sm">
        Hola Diego, te esperamos mañana a las 10:00 para tu corte con Luis.
        <div className="mt-2 flex gap-2">
          <span className="rounded-md bg-accent px-2.5 py-1 text-xs font-semibold text-accent-ink">Confirmar</span>
          <span className="rounded-md border border-line-strong px-2.5 py-1 text-xs">Cambiar hora</span>
        </div>
      </div>
      <div className="ml-auto w-fit rounded-2xl rounded-tr-sm bg-accent-soft px-3 py-2 text-sm text-accent">
        Confirmo ✓
      </div>
    </div>
  );
}

export function Features() {
  const reminderText = site.reminders
    ? `Un aviso por ${site.reminders} antes de cada cita, con botón para confirmar o cambiar la hora.`
    : "Un aviso antes de cada cita, con botón para confirmar o cambiar la hora.";
  return (
    <section id="funciones" className={`${wrap} py-28`}>
      <SectionHead
        eyebrow="Funciones"
        title={
          <>
            Todo tu negocio, <span className="text-ink-faint">en una sola pantalla.</span>
          </>
        }
        lead="Lo que necesitas para llevar tu agenda, y nada que estorbe."
      />

      <div className="mt-14 grid gap-4 md:grid-cols-6">
        <Reveal className="md:col-span-4">
          <SpotCard className="h-full p-7">
            <Eyebrow>Reservas 24/7</Eyebrow>
            <h3 className="mt-3 text-2xl font-semibold">Tu enlace reserva por ti, a cualquier hora</h3>
            <p className="mt-2 max-w-md text-ink-soft">
              Tus clientes eligen servicio, profesional y horario. No necesitan crear cuenta, aunque pueden hacerlo si
              quieren. Ponlo en tu Instagram, Google y WhatsApp.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 font-mono text-xs">
              {["instagram.com/tu-negocio", "Google Maps", "Estado de WhatsApp", "Código QR"].map((t) => (
                <span key={t} className="rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-ink-soft">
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
            <p className="mt-6 font-mono text-6xl font-semibold text-gradient">0%</p>
          </SpotCard>
        </Reveal>

        <Reveal className="md:col-span-3" delay={0}>
          <SpotCard className="h-full p-7">
            <Eyebrow>Recordatorios</Eyebrow>
            <h3 className="mt-3 text-2xl font-semibold">Menos sillas vacías</h3>
            <p className="mt-2 text-ink-soft">{reminderText}</p>
            <ReminderVisual />
          </SpotCard>
        </Reveal>

        <Reveal className="md:col-span-3" delay={80}>
          <SpotCard className="h-full p-7">
            <Eyebrow>Reportes</Eyebrow>
            <h3 className="mt-3 text-2xl font-semibold">Sabes qué funciona y cuándo contratar</h3>
            <p className="mt-2 text-ink-soft">Citas, ventas y ocupación por día y por profesional.</p>
            <BarsVisual />
          </SpotCard>
        </Reveal>

        <Reveal className="md:col-span-3" delay={0}>
          <SpotCard className="h-full p-7">
            <Eyebrow>Clientes</Eyebrow>
            <h3 className="mt-3 text-2xl font-semibold">Trae tu lista desde Excel</h3>
            <p className="mt-2 text-ink-soft">
              Visitas, servicios favoritos y notas de cada cliente. Importas tu archivo y listo.
            </p>
            <ImportVisual />
          </SpotCard>
        </Reveal>

        <Reveal className="md:col-span-3" delay={80}>
          <SpotCard className="h-full p-7">
            <Eyebrow>Equipo</Eyebrow>
            <h3 className="mt-3 text-2xl font-semibold">Cada quien con su agenda</h3>
            <p className="mt-2 text-ink-soft">
              Horarios, descansos y permisos por profesional. Tú ves todo; ellos, lo suyo.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-2">
              {[
                ["Luis", "8 citas", "bg-accent"],
                ["Beto", "6 citas", "bg-lime"],
                ["Sam", "Descanso", "bg-white/20"],
              ].map(([n, c, color]) => (
                <div key={n} className="rounded-xl border border-line bg-white/[0.03] p-3">
                  <span className={`block h-1 w-6 rounded-full ${color}`} />
                  <p className="mt-3 text-sm font-medium">{n}</p>
                  <p className="font-mono text-[11px] text-ink-faint">{c}</p>
                </div>
              ))}
            </div>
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
        <span className="font-mono text-ink">{show}</span>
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
    <section id="calculadora" className="border-y border-line bg-surface/50 py-28">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
        <SectionHead
          eyebrow="Calculadora"
          title="¿Cuánto te cuestan las citas que no llegan?"
          lead="Mueve los valores con los datos de tu negocio. El cálculo es tuyo, no un promedio inventado."
        />
        <Reveal>
          <div className="ring-gradient rounded-3xl bg-surface p-7">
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
            <div className="mt-8 rounded-2xl border border-line bg-bg/60 p-5">
              <p className="text-sm text-ink-soft">Dinero que se va al mes</p>
              <p className="mt-1 font-mono text-5xl font-semibold tabular-nums text-lime">{fmt(lost)}</p>
              <p className="mt-2 text-xs text-ink-faint">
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
    text: "Agrega tus servicios, horarios y a tu equipo. Si ya tienes clientes en Excel, los importas.",
  },
  { title: "Comparte tu enlace", text: "Ponlo en tu Instagram, tu perfil de Google y tu estado de WhatsApp." },
  {
    title: "Recibe citas",
    text: "Las reservas llegan solas a tu agenda y los recordatorios salen sin que hagas nada.",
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
            className="h-full bg-gradient-to-r from-accent to-lime transition-[width] duration-[1400ms] ease-out"
            style={{ width: inView ? "100%" : "0%" }}
          />
        </div>
        {steps.map((s, i) => (
          <li key={s.title} className="relative">
            <span
              className={`relative grid size-10 place-items-center rounded-full border font-mono text-sm transition-all duration-500 ${
                inView ? "border-accent bg-bg text-accent" : "border-line bg-bg text-ink-faint"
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
          <Isotipo className="pointer-events-none absolute -right-10 -top-10 h-[360px] w-auto text-white/[0.03]" />
          <Eyebrow>Nuestra historia</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.05] sm:text-5xl">
            Nació en una barbería real, no en una sala de juntas.
          </h2>
          <div className="mt-8 grid max-w-4xl gap-6 text-lg text-ink-soft md:grid-cols-2">
            <p>
              Gestaly empezó como el sistema interno de Crabs Barbershop. La agenda vivía en el celular, entre mensajes,
              audios y citas que se olvidaban.
            </p>
            <p>
              Lo construimos para que los clientes reservaran solos y el equipo supiera siempre quién seguía. Funcionó
              tan bien que decidimos abrirlo para cualquier negocio que viva de su agenda.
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
            className="pointer-events-none absolute left-1/2 top-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[100px]"
            aria-hidden="true"
          />
          <div className="relative">
            <Isotipo className="mx-auto h-14 w-auto text-accent" />
            <h2 className="mx-auto mt-8 max-w-2xl text-4xl font-semibold leading-[1.02] sm:text-6xl">
              Deja que tu agenda se llene sola.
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
  return (
    <footer className="border-t border-line">
      <div className={`${wrap} flex flex-col gap-10 py-14 md:flex-row md:justify-between`}>
        <div className="max-w-xs">
          <div className="flex items-center gap-2.5">
            <Isotipo className="h-7 w-auto text-accent" />
            <Logotipo className="h-4 w-auto" />
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            Agenda en línea para barberías, salones y profesionales independientes.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-faint">Producto</p>
            <ul className="mt-4 space-y-2.5 text-ink-soft">
              <li>
                <a href="#funciones" className="hover:text-ink">
                  Funciones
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
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-faint">Contacto</p>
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
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-faint">Legal</p>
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
