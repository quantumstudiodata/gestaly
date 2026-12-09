import Link from "next/link";
import { site } from "@/lib/site";
import { AgendaMock, BookingMock, ClientMock, ReminderMock, ReportMock } from "./Mockups";
import { Button, Logo, SectionHead } from "./ui";

const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/85 backdrop-blur">
      <div className={`${wrap} flex h-16 items-center justify-between`}>
        <Link href="/" aria-label="Gestaly, inicio">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-8 text-[15px] text-ink-soft md:flex" aria-label="Principal">
          <a href="#funciones" className="hover:text-ink">Funciones</a>
          <a href="#precios" className="hover:text-ink">Precios</a>
          <a href="#preguntas" className="hover:text-ink">Preguntas</a>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="#entrar" className="hidden text-[15px] text-ink-soft hover:text-ink sm:block">
            Entrar
          </Link>
          <Button href={site.signupUrl} className="h-10 px-4">
            Prueba gratis
          </Button>
        </div>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section className={`${wrap} grid items-center gap-12 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16`}>
      <div>
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm text-ink-soft">
          <span className="size-1.5 rounded-full bg-amber" aria-hidden="true" />
          Hecho en una barbería real
        </p>
        <h1 className="mt-6 text-[40px] font-bold leading-[1.05] sm:text-6xl">
          Tu agenda llena, sin perseguir a nadie por <span className="text-primary">WhatsApp</span>.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ink-soft">
          Tus clientes reservan solos desde tu enlace, reciben su recordatorio y tú ves tu agenda, tus
          clientes y tus ventas en un solo lugar.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={site.signupUrl}>Empieza gratis {site.trialDays} días</Button>
          <Button href="#precios" variant="ghost">
            Ver precios
          </Button>
        </div>
        <p className="mt-4 text-sm text-ink-soft">Sin tarjeta. Cancela cuando quieras.</p>
      </div>
      <div className="relative">
        <div className="absolute -inset-3 -z-10 sm:-inset-6 rounded-[32px] bg-primary-soft/60" aria-hidden="true" />
        <AgendaMock />
      </div>
    </section>
  );
}

const audience = [
  { title: "Barberías", text: "Cortes, barbas y combos con la duración exacta de cada servicio." },
  { title: "Salones y estéticas", text: "Varios profesionales, servicios largos y clientes que repiten." },
  { title: "Uñas, pestañas y cejas", text: "Citas cortas y seguidas, sin huecos ni empalmes." },
  { title: "Independientes", text: "Trabajas solo y quieres dejar de contestar mensajes a medianoche." },
];

export function Audience() {
  return (
    <section className="border-y border-line bg-muted/50 py-20">
      <div className={wrap}>
        <SectionHead
          eyebrow="Para quién es"
          title="Para negocios que viven de su agenda"
          lead="Si tu día se mide en citas, Gestaly es para ti."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {audience.map((a) => (
            <div key={a.title} className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="text-lg font-semibold">{a.title}</h3>
              <p className="mt-2 text-[15px] text-ink-soft">{a.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Features() {
  const reminderText = site.reminders
    ? `Cada cliente recibe un aviso por ${site.reminders} antes de su cita, con opción de confirmar o cambiar la hora.`
    : "Cada cliente recibe un aviso antes de su cita, con opción de confirmar o cambiar la hora.";
  const items = [
    {
      title: "Reservas en línea, a toda hora",
      text: "Compartes tu enlace y tus clientes eligen servicio, profesional y horario. No necesitan crear cuenta, aunque pueden hacerlo si quieren.",
      mock: <BookingMock />,
    },
    {
      title: "Recordatorios automáticos",
      text: `${reminderText} Menos sillas vacías, sin escribir un solo mensaje.`,
      mock: <ReminderMock />,
    },
    {
      title: "Tus clientes, con su historial",
      text: "Visitas, servicios favoritos y notas de cada cliente. Pasa tu lista actual desde Excel en minutos.",
      mock: <ClientMock />,
    },
    {
      title: "Reportes de tu negocio",
      text: "Citas, ventas y ocupación por día y por profesional, para saber qué funciona y cuándo contratar.",
      mock: <ReportMock />,
    },
  ];
  return (
    <section id="funciones" className={`${wrap} py-24`}>
      <SectionHead
        eyebrow="Funciones"
        title="Lo que necesitas para llevar tu agenda, y nada que estorbe"
      />
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {items.map((f) => (
          <article key={f.title} className="flex flex-col rounded-3xl border border-line bg-muted/40 p-6 sm:p-8">
            <h3 className="text-2xl font-semibold">{f.title}</h3>
            <p className="mt-3 text-ink-soft">{f.text}</p>
            <div className="mt-8 flex-1">{f.mock}</div>
          </article>
        ))}
      </div>
    </section>
  );
}

const steps = [
  { n: "1", title: "Crea tu cuenta", text: "Agrega tus servicios, horarios y a tu equipo. Si ya tienes clientes en Excel, los importas." },
  { n: "2", title: "Comparte tu enlace", text: "Ponlo en tu Instagram, tu perfil de Google y tu estado de WhatsApp." },
  { n: "3", title: "Recibe citas", text: "Las reservas llegan solas a tu agenda y los recordatorios salen sin que hagas nada." },
];

export function Steps() {
  return (
    <section className="bg-primary py-24 text-primary-ink">
      <div className={wrap}>
        <p className="text-sm font-medium opacity-80">Cómo funciona</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold leading-[1.1] sm:text-[44px]">
          Listo en una tarde, sin instalar nada
        </h2>
        <ol className="mt-14 grid gap-10 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="border-t border-primary-ink/25 pt-6">
              <span className="font-display text-5xl font-bold opacity-40">{s.n}</span>
              <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 opacity-80">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Story() {
  return (
    <section className={`${wrap} py-24`}>
      <div className="grid gap-10 rounded-3xl border border-line bg-surface p-8 sm:p-12 lg:grid-cols-[auto_1fr] lg:gap-16">
        <div className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-amber">
          Nuestra historia
        </div>
        <div>
          <h2 className="text-3xl font-bold leading-[1.1] sm:text-4xl">
            Nació en Crabs Barbershop, para resolver su propia agenda
          </h2>
          <div className="mt-6 max-w-2xl space-y-4 text-lg text-ink-soft">
            <p>
              Gestaly empezó como el sistema interno de Crabs Barbershop. La agenda vivía en el celular, entre
              mensajes, audios y citas que se olvidaban.
            </p>
            <p>
              Lo construimos para que los clientes reservaran solos y el equipo supiera siempre quién seguía. Funcionó
              tan bien en el día a día de la barbería que decidimos abrirlo para cualquier negocio que viva de su
              agenda.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section id="empezar" className={`${wrap} pb-24`}>
      <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-16 text-center text-bg sm:px-16">
        <h2 className="mx-auto max-w-2xl text-3xl font-bold leading-[1.1] sm:text-5xl">
          Deja que tu agenda se llene sola
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg opacity-75">
          Pruébalo {site.trialDays} días gratis. Sin tarjeta y sin compromiso.
        </p>
        <div className="mt-8 flex justify-center">
          <Link
            href={site.signupUrl}
            className="inline-flex h-12 items-center rounded-[10px] bg-amber px-6 font-medium text-[#1e1b17] transition-opacity duration-150 hover:opacity-90"
          >
            Crear mi cuenta gratis
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className={`${wrap} flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between`}>
        <div className="max-w-xs">
          <Logo />
          <p className="mt-3 text-sm text-ink-soft">Agenda en línea para barberías, salones y profesionales independientes.</p>
        </div>
        <div className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-3">
          <div>
            <p className="font-medium">Producto</p>
            <ul className="mt-3 space-y-2 text-ink-soft">
              <li><a href="#funciones" className="hover:text-ink">Funciones</a></li>
              <li><a href="#precios" className="hover:text-ink">Precios</a></li>
              <li><a href="#preguntas" className="hover:text-ink">Preguntas</a></li>
            </ul>
          </div>
          <div>
            <p className="font-medium">Contacto</p>
            <ul className="mt-3 space-y-2 text-ink-soft">
              <li><a href={`mailto:${site.email}`} className="hover:text-ink">{site.email}</a></li>
              {site.whatsapp && (
                <li><a href={`https://wa.me/${site.whatsapp}`} className="hover:text-ink">WhatsApp</a></li>
              )}
            </ul>
          </div>
          <div>
            <p className="font-medium">Legal</p>
            <ul className="mt-3 space-y-2 text-ink-soft">
              <li><Link href="#terminos" className="hover:text-ink">Términos</Link></li>
              <li><Link href="#privacidad" className="hover:text-ink">Privacidad</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className={`${wrap} border-t border-line py-6 text-sm text-ink-soft`}>
        © {year} Gestaly. Hecho en México.
      </div>
    </footer>
  );
}
