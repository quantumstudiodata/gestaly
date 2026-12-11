"use client";

import { useEffect, useState } from "react";
import { preguntas } from "@/lib/oferta";
import { site } from "@/lib/site";
import { Logotipo } from "../brand";
import { Efectos } from "./Efectos";
import { Flecha, Hero } from "./Hero";
import { PreciosB } from "./Precios";

const NAV = [
  ["/#sistema", "El sistema"],
  ["/#precios", "Precios"],
  ["/#preguntas", "Preguntas"],
];

export function Barra() {
  return (
    <header className="barra">
      <div className="e-wrap barra-in">
        <a href="/" aria-label="Gestaly, inicio">
          <Logotipo className="h-[16px] w-auto" />
        </a>
        <div className="hidden justify-self-center md:block">
          <nav className="nav glass" aria-label="Secciones">
            {NAV.map(([h, t]) => (
              <a key={h} href={h}>
                {t}
              </a>
            ))}
          </nav>
        </div>
        <div className="justify-self-end">
          <a href={site.signupUrl} className="bt solo iman">
            Prueba gratis
          </a>
        </div>
      </div>
    </header>
  );
}

const PARA: { t: string; d: string; puntos: string[]; icono: string }[] = [
  {
    t: "Barberías",
    icono: "M6 6a2 2 0 1 0 0-.01M6 18a2 2 0 1 0 0-.01M8 7l10 10M8 17L18 7",
    d: "Varias sillas, mucho movimiento y comisiones cada semana.",
    puntos: ["Agenda por barbero", "Comisión, sueldo o renta de silla", "Corte de caja sin pleitos"],
  },
  {
    t: "Estéticas y salones",
    icono: "M12 3c3 3 4 6 4 9a4 4 0 1 1-8 0c0-3 1-6 4-9z",
    d: "Servicios largos, varias especialistas y clientas frecuentes.",
    puntos: ["Duración por servicio", "Promociones y paquetes", "Reseñas por especialista"],
  },
  {
    t: "Uñas, pestañas y spa",
    icono: "M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.5-7 10-7 10z",
    d: "Todo con cita y anticipo para que nadie te deje plantada.",
    puntos: ["Pago anticipado en línea", "Recordatorio por WhatsApp", "Reagendar desde un enlace"],
  },
  {
    t: "Independientes",
    icono: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
    d: "Barbero o estilista por tu cuenta, en local o a domicilio.",
    puntos: ["Tu enlace para reservar", "Cobro y caja en el celular", "Cuánto ganaste hoy"],
  },
];

type Vista = { id: string; nombre: string; titulo: string; puntos: string[]; d?: [string, number]; d2?: [string, number]; m: string[]; nota?: string };

const VISTAS: Vista[] = [
  {
    id: "reservas",
    nombre: "Reservas",
    titulo: "Tu página para que reserven solos.",
    puntos: [
      "Con tu logo y tu enlace, sin que el cliente cree cuenta",
      "Elige servicio, persona, día y hora",
      "Anticipo con tarjeta, todo con tarjeta o anticipo por transferencia",
      "Conecta tu cuenta de Stripe y cobra en línea, con Apple Pay y Google Pay",
      "Tú decides anticipación, horarios, anticipo y hasta cuándo cambian su cita",
    ],
    d: ["/app/d-reservas.webp", 3225],
    d2: ["/app/d-pagos.webp", 1801],
    m: [
      "/app/m-reserva1.webp",
      "/app/m-reserva2.webp",
      "/app/m-reserva3.webp",
      "/app/m-reserva4.webp",
      "/app/m-reserva5.webp",
      "/app/m-reserva6.webp",
      "/app/m-reserva7.webp",
      "/app/m-config-citas.webp",
      "/app/m-config-pagos.webp",
    ],
    nota: "En computadora ves cómo configuras tus reservaciones y tus pagos en línea. Cambia a Celular para ver lo que ve tu cliente.",
  },
  {
    id: "inicio",
    nombre: "Inicio",
    titulo: "Cómo va el día, en cuanto abres.",
    puntos: ["Lo que llevan hoy contra tu meta", "Quién llegó a su cita y a quién falta cobrar", "Pendientes que necesitan tu decisión"],
    d: ["/app/d-inicio.webp", 2143],
    m: ["/app/m-inicio.webp"],
  },
  {
    id: "agenda",
    nombre: "Agenda",
    titulo: "Las citas de todo el equipo, día por persona.",
    puntos: ["Por persona, semana, lista o línea del tiempo", "Nueva cita en un toque", "Bloquea horarios y descansos"],
    d: ["/app/d-agenda.webp", 1576],
    m: ["/app/m-agenda.webp"],
  },
  {
    id: "cobro",
    nombre: "Cobro",
    titulo: "Servicios, quién atendió y cómo pagó.",
    puntos: ["Efectivo, tarjeta, transferencia o pago con QR", "Con QR el cliente paga en su teléfono y la venta se registra sola", "Descuento, propina y pago dividido", "Cada venta con folio, ligada a la caja"],
    d: ["/app/d-cobro-qr.webp", 1125],
    m: ["/app/m-cobro-sel.webp", "/app/m-cobro-qr.webp"],
  },
  {
    id: "movimientos",
    nombre: "Movimientos",
    titulo: "Cada venta, corte y gasto, con folio y hora.",
    puntos: ["Lo que entró, lo que salió y la ganancia", "Ventas, pagos con QR, anticipos en línea y gastos", "Los faltantes te piden decidir qué pasó", "Busca, filtra y descarga a Excel"],
    d: ["/app/d-movimientos.webp", 2575],
    m: ["/app/m-movimientos.webp"],
  },
  {
    id: "analitica",
    nombre: "Reportes",
    titulo: "Lo vendido, lo que quedó y cómo va cada quien.",
    puntos: ["El mes contra el mes anterior", "Resultado después de pagos y gastos", "Ventas y rendimiento por persona"],
    d: ["/app/d-analitica.webp", 1649],
    m: ["/app/m-analitica.webp"],
  },
  {
    id: "resenas",
    nombre: "Reseñas",
    titulo: "Qué opinan tus clientes, por persona.",
    puntos: ["Tu cliente califica con estrellas al terminar", "Promedio, reseñas y las que faltan por responder", "Calificación por persona del equipo", "Responde desde la app"],
    d: ["/app/d-resenas.webp", 1125],
    m: ["/app/m-encuesta.webp", "/app/m-resenas.webp"],
  },
  {
    id: "equipo",
    nombre: "Usuarios y permisos",
    titulo: "Cada quien ve solo lo que le toca.",
    puntos: ["Crea usuarios con su forma de pago", "Puestos listos o hechos a tu medida", "Prende y apaga cada permiso"],
    d: ["/app/d-usuarios.webp", 1200],
    m: ["/app/m-usuarios.webp", "/app/m-puesto.webp"],
  },
];

type Rasgo = { t: string; d: string; img?: string; alt?: string };

const CON_IMAGEN: Rasgo[] = [
  { t: "Corte de caja en 3 pasos", d: "Te dice cuánto debe haber en la caja, repartes, cuentas y cierras. Si falta dinero, te pide decidir qué pasó. Sale con ticket y PDF.", img: "/app/f-corte.webp", alt: "Corte de caja, paso 1 de 3" },
  { t: "Lo que de verdad te queda", d: "Tu ganancia del mes después de comisiones, sueldos y gastos, no solo lo vendido.", img: "/app/f-ganancia.webp", alt: "Ganancia del mes" },
  { t: "Comisiones como tú pagas", d: "Porcentaje, monto por servicio, sueldo, sueldo más porcentaje o renta de silla. La libreta de la semana se llena sola.", img: "/app/f-libreta.webp", alt: "Libreta de comisiones de la semana" },
  { t: "Meta del mes, en meta diaria", d: "Al abrir ves lo que llevan hoy y cuánto falta para la meta, más lo que necesita tu decisión.", img: "/app/f-meta.webp", alt: "Inicio con la meta del día" },
  { t: "Ideas con tus propias ventas", d: "Detecta tus horarios flojos y te propone qué hacer para llenarlos.", img: "/app/f-ideas.webp", alt: "Sugerencias para vender más" },
];

const SIN_IMAGEN: Rasgo[] = [
  { t: "Tu equipo crece, tu precio no", d: "Agrega a todas las personas que quieras al mismo precio." },
  { t: "WhatsApp sin costo por mensaje", d: "Los avisos salen listos y los mandas desde tu número con un toque." },
  { t: "Nada se borra", d: "Cada cambio queda en el historial con quién y por qué." },
  { t: "Cero comisiones", d: "Ni por cita, ni por cliente nuevo. Tus clientes son tuyos." },
];

function TarjetaImagen({ x, i, ancha }: { x: Rasgo; i: number; ancha?: boolean }) {
  return (
    <div
      className={`glass luz foco group flex flex-col overflow-hidden p-0 ${ancha ? "md:col-span-2 md:grid md:grid-cols-[1fr_1.05fr]" : ""}`}
      data-r
      style={{ ["--d" as string]: `${(i % 3) * 90}ms` }}
    >
      <div className={`p-6 ${ancha ? "md:self-center md:p-9" : ""}`}>
        <b className={`block leading-tight ${ancha ? "text-[26px]" : "text-[19px]"}`}>{x.t}</b>
        <p className="muted mt-2 text-[14.5px]">{x.d}</p>
      </div>
      <div className={`relative mt-auto px-6 ${ancha ? "md:pt-8" : ""}`}>
        <div
          className={`pantalla overflow-hidden rounded-t-[22px] border border-b-0 border-black/[0.06] transition-transform duration-700 group-hover:-translate-y-2 ${ancha ? "h-[320px] md:h-[380px]" : "h-[280px]"}`}
          style={{ boxShadow: "var(--e-pop)", maskImage: "linear-gradient(#000 78%, transparent)", WebkitMaskImage: "linear-gradient(#000 78%, transparent)" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={x.img} alt={x.alt} width={780} height={1030} className="block h-auto w-full" loading="lazy" />
        </div>
      </div>
    </div>
  );
}

export default function Landing() {
  const [v, setV] = useState("reservas");
  const [cel, setCel] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches) setCel(true);
  }, []);
  const info = VISTAS.find((x) => x.id === v)!;
  const soloCel = !info.d;
  const verCel = cel || soloCel;

  return (
    <main className="espejo">
      <Efectos />
      <Barra />

      <section className="pt-12 sm:pt-16">
        <Hero />
      </section>

      {/* Para quién */}
      <section className="pt-20 sm:pt-28">
        <div className="e-wrap">
          <div className="max-w-2xl" data-r>
            <span className="lab">Para quién es</span>
            <h2 className="display mt-3 text-[44px] sm:text-[60px]">
              Hecho para quien vive <span className="text-[#6b7b8c]">de su agenda</span>
            </h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PARA.map((p, i) => (
              <div
                key={p.t}
                className="glass tilt luz foco group flex flex-col p-5"
                data-r
                style={{ ["--d" as string]: `${i * 90}ms` }}
              >
                <span className="grid size-11 place-items-center rounded-2xl bg-[#13171c] text-white transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d={p.icono} />
                  </svg>
                </span>
                <b className="mt-4 text-[18px]">{p.t}</b>
                <span className="muted mt-1 text-[14px]">{p.d}</span>
                <ul className="mt-4 grid gap-1.5">
                  {p.puntos.map((x) => (
                    <li key={x} className="flex gap-2 text-[13.5px]">
                      <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-[#4b6274]" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pantallas reales */}
      <section id="sistema" className="scroll-mt-20 pt-20 sm:pt-28">
        <div className="e-wrap">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end" data-r>
            <div className="max-w-xl">
              <span className="lab">El sistema</span>
              <h2 className="display mt-3 text-[44px] sm:text-[60px]">
                Así se ve <span className="text-[#6b7b8c]">por dentro</span>
              </h2>
              <p className="muted mt-3">Pantallas reales de la app, con datos de ejemplo. Cambia de pestaña y desliza dentro de cada pantalla.</p>
            </div>
            <div className="nav glass claro self-start md:self-auto">
              {[
                [false, "Computadora"],
                [true, "Celular"],
              ].map(([c, t]) => (
                <button key={t as string} type="button" aria-pressed={cel === c} onClick={() => setCel(c as boolean)}>
                  {t as string}
                </button>
              ))}
            </div>
          </div>

          <div className="nav glass mt-6 max-w-full" data-r>
            {VISTAS.map((x) => (
              <button key={x.id} type="button" aria-pressed={v === x.id} onClick={() => setV(x.id)}>
                {x.nombre}
              </button>
            ))}
          </div>

          <div className="mt-6 grid items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)]" key={`${v}-${verCel}`}>
            <div className="glass entra p-6">
              <span className="lab">{info.nombre}</span>
              <p className="titulo mt-2">{info.titulo}</p>
              <ul className="mt-5 grid gap-3">
                {info.puntos.map((t) => (
                  <li key={t} className="muted flex gap-2.5 text-[14.5px]">
                    <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-[#4b6274]" />
                    {t}
                  </li>
                ))}
              </ul>
              {soloCel && !cel && <p className="faint mt-5 text-xs">Tus clientes la abren en su celular.</p>}
              {info.nota && !verCel && <p className="faint mt-5 text-xs">{info.nota}</p>}
              {!verCel && <p className="faint mt-5 text-xs">Desliza dentro de la pantalla para ver más.</p>}
            </div>

            {verCel ? (
              <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-4 [&>*:first-child]:ml-auto [&>*:last-child]:mr-auto" style={{ scrollbarWidth: "none" }}>
                {info.m.map((src, k) => (
                  <div
                    key={src}
                    className={`glass entra tilt w-[250px] shrink-0 snap-center p-2 ${info.m.length > 2 ? "sm:w-[230px] xl:w-[190px]" : "sm:w-[270px]"}`}
                    style={{ borderRadius: 40, boxShadow: "var(--e-pop), var(--e-hi)", animationDelay: `${k * 90}ms` }}
                  >
                    <div className="pantalla overflow-hidden" style={{ borderRadius: 32 }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt={`${info.nombre} en el celular`} width={390} height={844} className="block h-auto w-full" loading="lazy" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="glass entra overflow-hidden p-2" style={{ boxShadow: "var(--e-pop), var(--e-hi)" }}>
                <div className="pantalla h-[min(600px,64vw)] overflow-y-auto overscroll-contain rounded-[14px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={info.d![0]} alt={`${info.nombre} en la computadora`} width={1600} height={info.d![1]} className="block h-auto w-full" loading="lazy" />
                  {info.d2 && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={info.d2[0]} alt={`${info.nombre}, más ajustes`} width={1600} height={info.d2[1]} className="block h-auto w-full border-t border-black/5" loading="lazy" />
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Lo que lo hace distinto */}
      <section className="pt-20 sm:pt-28">
        <div className="e-wrap">
          <div className="max-w-2xl" data-r>
            <span className="lab">Lo que lo hace distinto</span>
            <h2 className="display mt-3 text-[44px] sm:text-[60px]">
              Más que una agenda. <span className="text-[#6b7b8c]">Tu negocio con números.</span>
            </h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <TarjetaImagen x={CON_IMAGEN[0]} i={0} ancha />
            <TarjetaImagen x={CON_IMAGEN[1]} i={1} />
            {CON_IMAGEN.slice(2).map((x, k) => (
              <TarjetaImagen key={x.t} x={x} i={k} />
            ))}
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SIN_IMAGEN.map((x, i) => (
              <div key={x.t} className="oscuro luz tilt foco p-6" data-r style={{ ["--d" as string]: `${i * 80}ms` }}>
                <b className="block text-[17px]">{x.t}</b>
                <p className="mt-2 text-[14px] text-white/70">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Precios */}
      <section id="precios" className="scroll-mt-20 pt-20 sm:pt-28">
        <div className="e-wrap">
          <div className="mx-auto max-w-2xl text-center" data-r>
            <span className="lab">Precios</span>
            <h2 className="display mt-3 text-[44px] sm:text-[64px]">
              Dos planes. <span className="text-[#6b7b8c]">Todo incluido.</span>
            </h2>
            <p className="muted mt-4 text-[16px]">Sin comisiones, sin cobro por persona y sin funciones escondidas en planes caros.</p>
          </div>
          <div className="mt-10">
            <PreciosB />
          </div>
        </div>
      </section>

      {/* Preguntas */}
      <section id="preguntas" className="scroll-mt-20 pt-20 sm:pt-28">
        <div className="e-wrap grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div data-r>
            <span className="lab">Preguntas frecuentes</span>
            <h2 className="display mt-3 text-[44px] sm:text-[56px]">
              Lo que <span className="text-[#6b7b8c]">nos preguntan</span>
            </h2>
            {site.email && (
              <p className="muted mt-4">
                ¿Otra duda? Escríbenos a{" "}
                <a href={`mailto:${site.email}`} className="font-semibold text-[#13171c] underline underline-offset-4">
                  {site.email}
                </a>
              </p>
            )}
          </div>
          <div className="grid gap-2.5">
            {preguntas.map((q, i) => (
              <details key={q.p} className="glass luz group p-0" data-r style={{ ["--d" as string]: `${i * 40}ms`, borderRadius: 18 }}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[15px] font-semibold [&::-webkit-details-marker]:hidden">
                  {q.p}
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#13171c]/[0.06] transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="muted entra px-5 pb-5 text-[14.5px] leading-relaxed">{q.r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Cierre */}
      <section className="pt-20 sm:pt-28">
        <div className="e-wrap">
          <div className="oscuro luz relative overflow-hidden px-6 py-14 text-center sm:px-12 sm:py-20" data-r="zoom">
            <h2 className="display mx-auto max-w-3xl text-[44px] sm:text-[72px]">Deja la libreta hoy.</h2>
            <p className="mx-auto mt-4 max-w-lg text-[16px] text-white/70">
              {site.trialDays} días con todo incluido. Sin tarjeta. Si no te convence, no pagas nada.
            </p>
            <a href={site.signupUrl} className="bt sec iman brilla mt-8">
              Empezar gratis <Flecha />
            </a>
          </div>
        </div>
      </section>

      <Pie />
    </main>
  );
}

export function Pie() {
  return (
    <footer className="pb-10 pt-16">
      <div className="e-wrap">
        <div className="glass grid gap-8 p-6 sm:p-8 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Logotipo className="h-4 w-auto" />
            <p className="muted mt-3 max-w-xs text-[14px]">Gestaly es un sistema en línea para agendar, cobrar, llevar la caja y ver reportes de negocios de belleza y cuidado personal.</p>
          </div>
          <div>
            <p className="lab">Gestaly</p>
            <ul className="mt-3 grid gap-2 text-[14px]">
              <li>
                <a href="/#sistema" className="muted hover:text-[#13171c]">El sistema</a>
              </li>
              <li>
                <a href="/#precios" className="muted hover:text-[#13171c]">Precios</a>
              </li>
              <li>
                <a href="/#preguntas" className="muted hover:text-[#13171c]">Preguntas frecuentes</a>
              </li>
            </ul>
          </div>
          <div>
            <p className="lab">Contacto</p>
            <ul className="mt-3 grid gap-2 text-[14px]">
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`} className="font-semibold">
                    {site.email}
                  </a>
                </li>
              )}
              <li className="muted">{site.ubicacion}</li>
              <li>
                <a href="/terminos" className="muted hover:text-[#13171c]">Términos y condiciones</a>
              </li>
              <li>
                <a href="/privacidad" className="muted hover:text-[#13171c]">Aviso de privacidad</a>
              </li>
            </ul>
          </div>
        </div>
        <p className="faint mt-5 text-center text-[12.5px]">© {new Date().getFullYear()} Gestaly. Precios en pesos mexicanos.</p>
      </div>
    </footer>
  );
}
