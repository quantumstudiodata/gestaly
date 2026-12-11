"use client";

// Propuestas para la sección "Lo que lo hace distinto". Todas usan pantallas de la app.

import { useEffect, useRef, useState } from "react";

export type Punto = {
  id: string;
  pregunta: string;
  t: string;
  d: string;
  antes: string;
  cifra: string;
  cifraLab: string;
  img: string;
  alto: number;
};

export const PUNTOS: Punto[] = [
  {
    id: "caja",
    pregunta: "¿Cuadra la caja?",
    t: "Corte de caja en 3 pasos",
    d: "Te dice cuánto debe haber, repartes, cuentas y cierras. Si falta dinero, te pide decidir qué pasó. Sale con ticket y PDF.",
    antes: "Contar billetes, sumar con la calculadora y discutir quién se llevó qué.",
    cifra: "3",
    cifraLab: "pasos para cerrar el día",
    img: "/app/f-corte.webp",
    alto: 1030,
  },
  {
    id: "ganancia",
    pregunta: "¿Cuánto me quedó de verdad?",
    t: "Lo que de verdad te queda",
    d: "Tu ganancia del mes después de comisiones, sueldos y gastos, no solo lo vendido.",
    antes: "Sabes lo que vendiste, pero no lo que te queda después de pagar todo.",
    cifra: "$10,570",
    cifraLab: "de ganancia, no de ventas",
    img: "/app/f-ganancia.webp",
    alto: 1070,
  },
  {
    id: "comisiones",
    pregunta: "¿Cuánto le pago a cada quién?",
    t: "Comisiones como tú pagas",
    d: "Porcentaje, monto por servicio, sueldo, sueldo más porcentaje o renta de silla. La libreta de la semana se llena sola.",
    antes: "Una libreta con rayones y la cuenta del sábado a mano.",
    cifra: "5",
    cifraLab: "formas de pagarle a tu equipo",
    img: "/app/f-libreta.webp",
    alto: 860,
  },
  {
    id: "linea",
    pregunta: "¿Me pagan antes de venir?",
    t: "Anticipos en línea y cobro con QR",
    d: "Conecta tu cuenta de Stripe: cobra el anticipo al reservar y, en el local, muestra un QR para que paguen desde su celular. Todo cae solo en tus movimientos.",
    antes: "Te dejan plantado, pierdes la hora y nadie paga el hueco.",
    cifra: "$0",
    cifraLab: "de comisión de Gestaly por pago",
    img: "/app/m-cobro-qr.webp",
    alto: 1688,
  },
  {
    id: "resenas",
    pregunta: "¿Cómo consigo más clientes?",
    t: "Reseñas que se piden solas",
    d: "Al terminar la cita le llega a tu cliente un mensaje para calificar. Las estrellas se ven en tu página y por persona.",
    antes: "Pedir reseñas de palabra y que nadie las deje.",
    cifra: "4.9",
    cifraLab: "estrellas, visibles en tu página",
    img: "/app/m-resenas.webp",
    alto: 1688,
  },
  {
    id: "meta",
    pregunta: "¿Voy bien este mes?",
    t: "Meta del mes, en meta diaria",
    d: "Al abrir ves lo que llevan hoy y cuánto falta para la meta, más lo que necesita tu decisión.",
    antes: "Te enteras a fin de mes, cuando ya no hay nada que hacer.",
    cifra: "1",
    cifraLab: "vistazo al abrir la app",
    img: "/app/f-meta.webp",
    alto: 1020,
  },
  {
    id: "ideas",
    pregunta: "¿Cómo lleno los días flojos?",
    t: "Ideas con tus propias ventas",
    d: "Detecta tus horarios flojos y te propone qué hacer para llenarlos.",
    antes: "Adivinar y publicar promociones al azar.",
    cifra: "Mar",
    cifraLab: "tu día más flojo, con propuesta",
    img: "/app/f-ideas.webp",
    alto: 1060,
  },
];

export const EXTRAS = [
  { t: "Tu equipo crece, tu precio no", d: "Agrega a todas las personas que quieras al mismo precio." },
  { t: "WhatsApp sin costo por mensaje", d: "Los avisos salen listos y los mandas desde tu número con un toque." },
  { t: "Nada se borra", d: "Cada cambio queda en el historial con quién y por qué." },
  { t: "Cero comisiones", d: "Ni por cita, ni por cliente nuevo. Tus clientes son tuyos." },
];

function Encabezado({ claro, titulo, gris }: { claro?: boolean; titulo: string; gris: string }) {
  return (
    <div className="max-w-2xl" data-r>
      <span className="lab">Lo que lo hace distinto</span>
      <h2 className="display mt-3 text-[44px] sm:text-[60px]">
        {titulo} <span className={claro ? "text-white/45" : "text-[#6b7b8c]"}>{gris}</span>
      </h2>
    </div>
  );
}

function Pantalla({ p, alto = 420, className = "", redonda = 22 }: { p: Punto; alto?: number; className?: string; redonda?: number }) {
  return (
    <div className={`pantalla overflow-hidden ${className}`} style={{ maxHeight: alto, aspectRatio: `780 / ${p.alto}`, borderRadius: redonda }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.img} alt={p.t} width={780} height={p.alto} className="block h-auto w-full" loading="lazy" />
    </div>
  );
}

function Cel({ p, alto = 560 }: { p: Punto; alto?: number }) {
  return (
    <div className="glass p-2" style={{ borderRadius: 40, boxShadow: "var(--e-pop), var(--e-hi)" }}>
      <Pantalla p={p} alto={alto} redonda={32} />
    </div>
  );
}

function Extras({ oscuro = true }: { oscuro?: boolean }) {
  return (
    <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {EXTRAS.map((x, i) => (
        <div key={x.t} className={`${oscuro ? "oscuro" : "glass"} luz tilt foco p-6`} data-r style={{ ["--d" as string]: `${i * 80}ms` }}>
          <b className="block text-[17px]">{x.t}</b>
          <p className={`mt-2 text-[14px] ${oscuro ? "text-white/70" : "muted"}`}>{x.d}</p>
        </div>
      ))}
    </div>
  );
}

/* A. Las preguntas que te haces cada semana: pestañas grandes que avanzan solas */
export function DistintoPreguntas() {
  const [i, setI] = useState(0);
  const [pausa, setPausa] = useState(false);
  useEffect(() => {
    if (pausa) return;
    const t = setInterval(() => setI((x) => (x + 1) % PUNTOS.length), 5200);
    return () => clearInterval(t);
  }, [pausa]);
  const p = PUNTOS[i];
  return (
    <div className="e-wrap">
      <Encabezado titulo="Las preguntas" gris="que te haces cada semana." />
      <div className="mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]" onMouseEnter={() => setPausa(true)} onMouseLeave={() => setPausa(false)}>
        <ol className="grid gap-1" data-r>
          {PUNTOS.map((x, k) => (
            <li key={x.id}>
              <button
                type="button"
                onClick={() => setI(k)}
                className={`relative w-full overflow-hidden rounded-[18px] px-5 py-4 text-left transition-colors ${k === i ? "glass" : "hover:bg-white/40"}`}
              >
                <span className={`block text-[20px] font-semibold leading-tight sm:text-[24px] ${k === i ? "" : "text-[#7d8893]"}`}>{x.pregunta}</span>
                {k === i && (
                  <>
                    <span className="entra mt-2 block text-[14.5px] text-[#56616c]">
                      <b className="text-[#13171c]">{x.t}.</b> {x.d}
                    </span>
                    {!pausa && <span key={i} className="progreso absolute bottom-0 left-0 h-[3px] bg-[#13171c]" />}
                  </>
                )}
              </button>
            </li>
          ))}
        </ol>
        <div className="relative lg:sticky lg:top-24" data-r="zoom">
          <div className="oscuro relative overflow-hidden px-6 pt-8 sm:px-12 sm:pt-12" style={{ borderRadius: 28 }}>
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="cifra block text-[56px] sm:text-[72px]">{p.cifra}</span>
                <span className="lab">{p.cifraLab}</span>
              </div>
            </div>
            <div key={p.id} className="entra mx-auto mt-8 max-w-[340px]">
              <div className="rounded-t-[30px] bg-white/10 p-2 pb-0">
                <Pantalla p={p} alto={400} redonda={24} className="rounded-b-none" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Extras />
    </div>
  );
}

/* B. Recorrido fijo: al bajar, el celular se queda y cambia de pantalla */
export function DistintoRecorrido() {
  const [i, setI] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setI(Number((e.target as HTMLElement).dataset.k))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className="e-wrap">
      <Encabezado titulo="Más que una agenda." gris="Así se ve cada respuesta." />
      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          {PUNTOS.map((p, k) => (
            <div
              key={p.id}
              data-k={k}
              ref={(el) => {
                refs.current[k] = el;
              }}
              className={`flex min-h-[46vh] flex-col justify-center border-l-2 py-10 pl-6 transition-all duration-500 sm:pl-10 ${k === i ? "border-[#13171c] opacity-100" : "border-black/10 opacity-35"}`}
            >
              <span className="lab">
                {String(k + 1).padStart(2, "0")} · {p.pregunta}
              </span>
              <b className="display mt-3 block text-[36px] sm:text-[48px]">{p.t}</b>
              <p className="muted mt-3 max-w-lg text-[16px]">{p.d}</p>
              <div className="mx-auto mt-6 w-[260px] lg:hidden">
                <Cel p={p} alto={420} />
              </div>
            </div>
          ))}
        </div>
        <div className="hidden lg:block">
          <div className="sticky top-24">
            <div className="relative">
              {PUNTOS.map((p, k) => (
                <div key={p.id} className={`transition-all duration-700 ${k === 0 ? "" : "absolute inset-0"} ${k === i ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"}`}>
                  <Cel p={p} alto={620} />
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-center gap-1.5">
              {PUNTOS.map((p, k) => (
                <span key={p.id} className={`h-1.5 rounded-full transition-all ${k === i ? "w-6 bg-[#13171c]" : "w-1.5 bg-black/15"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <Extras />
    </div>
  );
}

/* C. Antes y con Gestaly: un interruptor cambia todas las tarjetas */
export function DistintoAntes() {
  const [con, setCon] = useState(true);
  return (
    <div className="e-wrap">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Encabezado titulo="Deja la libreta." gris="Mira la diferencia." />
        <div className="nav glass claro self-start md:self-auto" data-r>
          {[
            [false, "Con libreta"],
            [true, "Con Gestaly"],
          ].map(([c, t]) => (
            <button key={t as string} type="button" aria-pressed={con === c} onClick={() => setCon(c as boolean)}>
              {t as string}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PUNTOS.slice(0, 6).map((p, k) => (
          <div key={p.id} className="glass luz foco group relative flex h-[440px] flex-col overflow-hidden p-0" data-r style={{ ["--d" as string]: `${(k % 3) * 90}ms` }}>
            <div className="p-6 pb-4">
              <span className="lab">{p.pregunta}</span>
              <b className="mt-2 block text-[19px] leading-tight">{con ? p.t : "Hoy, sin sistema"}</b>
            </div>
            <div className="relative flex-1">
              <div className={`absolute inset-0 px-6 transition-all duration-700 ${con ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
                <div className="h-full overflow-hidden rounded-t-[22px] border border-b-0 border-black/[0.06]" style={{ boxShadow: "var(--e-pop)" }}>
                  <Pantalla p={p} alto={600} redonda={0} />
                </div>
              </div>
              <div
                className={`absolute inset-x-6 bottom-6 top-0 rounded-[18px] p-5 transition-all duration-700 ${con ? "-translate-y-6 opacity-0" : "translate-y-0 opacity-100"}`}
                style={{
                  background: "repeating-linear-gradient(#fbf8ef 0 27px, #d9e2ea 27px 28px)",
                  boxShadow: "inset 3px 0 0 #e4a6a6, 0 12px 30px -18px rgba(0,0,0,.35)",
                }}
              >
                <p className="text-[20px] leading-[28px] text-[#3c4650]" style={{ fontFamily: "'Bradley Hand', 'Segoe Print', 'Comic Sans MS', cursive" }}>
                  {p.antes}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Extras />
    </div>
  );
}

/* D. Carrusel horizontal de pantallas grandes */
export function DistintoCarrusel() {
  const ref = useRef<HTMLDivElement>(null);
  const mover = (dir: number) => ref.current?.scrollBy({ left: dir * (ref.current.clientWidth * 0.8), behavior: "smooth" });
  return (
    <div>
      <div className="e-wrap flex items-end justify-between gap-6">
        <Encabezado titulo="Más que una agenda." gris="Tu negocio con números." />
        <div className="hidden gap-2 md:flex" data-r>
          {[-1, 1].map((d) => (
            <button key={d} type="button" onClick={() => mover(d)} aria-label={d < 0 ? "Anterior" : "Siguiente"} className="glass grid size-12 place-items-center rounded-full">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d={d < 0 ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
              </svg>
            </button>
          ))}
        </div>
      </div>
      <div
        ref={ref}
        className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6"
        style={{ scrollbarWidth: "none", paddingInline: "max(18px, calc((100vw - 1160px) / 2 + 3vw))", scrollPaddingInline: "max(18px, calc((100vw - 1160px) / 2 + 3vw))" }}
      >
        {PUNTOS.map((p, k) => (
          <div key={p.id} className="oscuro luz group relative flex w-[300px] shrink-0 snap-start flex-col overflow-hidden sm:w-[380px]" style={{ borderRadius: 28 }}>
            <div className="p-7">
              <span className="lab">
                {String(k + 1).padStart(2, "0")} / {String(PUNTOS.length).padStart(2, "0")}
              </span>
              <b className="display mt-3 block text-[34px]">{p.t}</b>
              <p className="mt-3 text-[14.5px] text-white/70">{p.d}</p>
            </div>
            <div className="mt-auto px-7">
              <div className="rounded-t-[26px] bg-white/10 p-2 pb-0 transition-transform duration-700 group-hover:-translate-y-3">
                <Pantalla p={p} alto={330} redonda={20} className="rounded-b-none" />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="e-wrap">
        <Extras oscuro={false} />
      </div>
    </div>
  );
}

/* E. Números grandes y filas alternadas */
export function DistintoNumeros() {
  const filas = PUNTOS.slice(0, 5);
  return (
    <div className="e-wrap">
      <div className="oscuro luz relative overflow-hidden px-6 py-12 sm:px-12 sm:py-16" style={{ borderRadius: 32 }} data-r="zoom">
        <Encabezado claro titulo="Más que una agenda." gris="Tu negocio con números." />
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {[
            ["$0", "comisión por cita o por pago"],
            ["3", "pasos para cerrar la caja"],
            ["∞", "personas al mismo precio"],
            ["4.9", "estrellas que se piden solas"],
          ].map(([c, t]) => (
            <div key={t} className="border-t border-white/15 pt-4">
              <span className="cifra block text-[64px] sm:text-[88px]">{c}</span>
              <span className="text-[14px] text-white/65">{t}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-16 grid gap-16 sm:gap-24">
        {filas.map((p, k) => (
          <div key={p.id} className={`grid items-center gap-8 md:grid-cols-2 ${k % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
            <div data-r={k % 2 ? "der" : "izq"}>
              <span className="lab">{p.pregunta}</span>
              <b className="display mt-3 block text-[40px] sm:text-[52px]">{p.t}</b>
              <p className="muted mt-4 max-w-md text-[16px]">{p.d}</p>
              <p className="faint mt-5 max-w-md border-l-2 border-black/10 pl-4 text-[14px] line-through decoration-black/25">{p.antes}</p>
            </div>
            <div className="relative" data-r="zoom">
              <div className="absolute inset-x-[8%] inset-y-[10%] rounded-full bg-white/70 blur-3xl" />
              <div className="relative mx-auto w-[min(330px,80vw)] tilt">
                <Cel p={p} alto={460} />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-16">
        <Extras />
      </div>
    </div>
  );
}

export const OPCIONES_DISTINTO = [
  { id: "a", t: "Opción A. Las preguntas que te haces (pestañas que avanzan solas)", C: DistintoPreguntas },
  { id: "b", t: "Opción B. Recorrido: el celular se queda fijo y cambia al bajar", C: DistintoRecorrido },
  { id: "c", t: "Opción C. Con libreta contra con Gestaly (interruptor)", C: DistintoAntes },
  { id: "d", t: "Opción D. Carrusel de tarjetas oscuras", C: DistintoCarrusel },
  { id: "e", t: "Opción E. Números grandes y filas alternadas", C: DistintoNumeros },
];
