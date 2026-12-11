"use client";

// Propuestas para "Lo que lo hace distinto". Solo texto: sin capturas.

import { useEffect, useRef, useState } from "react";

type Rasgo = { id: string; corto: string; t: string; d: string; antes: string; pregunta: string };

export const RASGOS: Rasgo[] = [
  {
    id: "corte",
    corto: "Corte de caja guiado",
    t: "La caja cuadra sola.",
    d: "Te dice cuánto debe haber, cuentas y cierras. Si falta dinero, te pide decidir qué pasó. Cada corte con folio, ticket y PDF.",
    antes: "Contar billetes, sumar con calculadora y discutir quién se llevó qué.",
    pregunta: "¿Cuadra la caja?",
  },
  {
    id: "ganancia",
    corto: "Ganancia real",
    t: "Sabes lo que te queda, no solo lo que vendes.",
    d: "Tu ganancia del mes después de comisiones, sueldos y gastos, con la cuenta paso a paso.",
    antes: "Ves lo que entró, pero no lo que te queda después de pagar todo.",
    pregunta: "¿Cuánto me quedó de verdad?",
  },
  {
    id: "comisiones",
    corto: "Comisiones automáticas",
    t: "Cada quien cobra lo justo, sin libreta.",
    d: "Porcentaje, monto por servicio, sueldo, sueldo más porcentaje o renta de silla. Lo pendiente queda anotado hasta que se paga.",
    antes: "La cuenta del sábado a mano, con rayones y reclamos.",
    pregunta: "¿Cuánto le pago a cada quién?",
  },
  {
    id: "linea",
    corto: "Cobro con QR y anticipos",
    t: "Te pagan antes de llegar.",
    d: "Conecta tu cuenta de Stripe: anticipo al reservar y, en el local, un QR para que paguen desde su teléfono. La venta se registra sola.",
    antes: "Te dejan plantado y nadie paga la hora perdida.",
    pregunta: "¿Me pagan si no vienen?",
  },
  {
    id: "meta",
    corto: "Meta diaria por persona",
    t: "La meta del mes, partida en días.",
    d: "Escribes cuánto quieres que te quede y la app calcula cuánto debe vender cada quien hoy.",
    antes: "Te enteras a fin de mes, cuando ya no hay nada que hacer.",
    pregunta: "¿Voy bien este mes?",
  },
  {
    id: "resenas",
    corto: "Reseñas por persona",
    t: "Sabes qué opinan de cada quien.",
    d: "Tu cliente califica al terminar. Ves el promedio, las que faltan por responder y la calificación de cada persona.",
    antes: "Te enteras de una queja cuando el cliente ya no regresó.",
    pregunta: "¿Qué opinan mis clientes?",
  },
  {
    id: "ideas",
    corto: "Ideas con tus ventas",
    t: "Llena tus horas flojas.",
    d: "Detecta los días y horarios con menos movimiento y te propone qué hacer. Tú decides si la aplicas.",
    antes: "Adivinar y lanzar promociones al azar.",
    pregunta: "¿Cómo lleno los martes?",
  },
  {
    id: "historial",
    corto: "Nada se borra",
    t: "Todo queda con nombre y hora.",
    d: "Ventas canceladas, cortes corregidos y pagos modificados quedan en el historial con quién y por qué.",
    antes: "Hojas arrancadas y versiones distintas de la misma historia.",
    pregunta: "¿Quién movió esto?",
  },
];

const EXTRAS = ["Sin cobro por persona", "WhatsApp sin costo por mensaje", "Permisos por puesto", "Funciona en celular y computadora", "Folio en cada venta", "Descarga a Excel", "Propinas aparte"];

function Titulo({ claro, a, b, centro }: { claro?: boolean; a: string; b: string; centro?: boolean }) {
  return (
    <div className={`max-w-3xl ${centro ? "mx-auto text-center" : ""}`} data-r>
      <span className="lab">Lo que lo hace distinto</span>
      <h2 className="display mt-3 text-[44px] sm:text-[64px]">
        {a} <span className={claro ? "text-white/40" : "text-[#6b7b8c]"}>{b}</span>
      </h2>
    </div>
  );
}

/* A. Marquesinas: frases que corren en dos direcciones */
export function DistintoMarquesina() {
  const fila1 = RASGOS.slice(0, 4);
  const fila2 = RASGOS.slice(4);
  const Fila = ({ xs, rev }: { xs: Rasgo[]; rev?: boolean }) => (
    <div className="marq group">
      <div className={`marq-in ${rev ? "rev" : ""}`}>
        {[...xs, ...xs, ...xs].map((x, k) => (
          <span key={k} className="flex shrink-0 items-center gap-5 pr-5">
            <span className="display whitespace-nowrap py-3 text-[40px] leading-[1.1] sm:text-[64px]">{x.corto}</span>
            <span className="size-3 rounded-full bg-[#4b6274]" />
          </span>
        ))}
      </div>
    </div>
  );
  return (
    <div>
      <div className="e-wrap">
        <Titulo a="Más que una agenda." b="Tu negocio con números." />
      </div>
      <div className="mt-10 grid gap-2 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <Fila xs={fila1} />
        <Fila xs={fila2} rev />
      </div>
      <div className="e-wrap mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {RASGOS.slice(0, 4).map((x, i) => (
          <div key={x.id} className="border-t border-black/10 pt-5" data-r style={{ ["--d" as string]: `${i * 80}ms` }}>
            <b className="block text-[18px] leading-snug">{x.t}</b>
            <p className="muted mt-2 text-[14.5px]">{x.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* B. Carrusel de una frase grande a la vez */
export function DistintoFrase() {
  const [i, setI] = useState(0);
  const [pausa, setPausa] = useState(false);
  useEffect(() => {
    if (pausa) return;
    const t = setTimeout(() => setI((x) => (x + 1) % RASGOS.length), 4800);
    return () => clearTimeout(t);
  }, [i, pausa]);
  const x = RASGOS[i];
  return (
    <div className="e-wrap">
      <div className="oscuro luz relative overflow-hidden px-6 py-14 sm:px-16 sm:py-20" style={{ borderRadius: 32 }} onMouseEnter={() => setPausa(true)} onMouseLeave={() => setPausa(false)}>
        <div className="flex items-center justify-between gap-4">
          <span className="lab">Lo que lo hace distinto</span>
          <span className="lab">
            {String(i + 1).padStart(2, "0")} / {String(RASGOS.length).padStart(2, "0")}
          </span>
        </div>
        <div key={x.id} className="frase-in mt-10 min-h-[260px] sm:min-h-[300px]">
          <span className="text-[15px] text-white/50">{x.pregunta}</span>
          <h3 className="display mt-3 max-w-4xl text-[52px] sm:text-[96px]">{x.t}</h3>
          <p className="mt-6 max-w-xl text-[16px] text-white/70">{x.d}</p>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {RASGOS.map((r, k) => (
            <button key={r.id} type="button" onClick={() => setI(k)} aria-label={r.corto} className="relative h-1.5 w-10 overflow-hidden rounded-full bg-white/15 sm:w-14">
              {k < i && <span className="absolute inset-0 bg-white" />}
              {k === i && <span key={`${i}-${pausa}`} className={`absolute inset-y-0 left-0 bg-white ${pausa ? "w-full opacity-60" : "llenar"}`} />}
            </button>
          ))}
          <span className="sp flex-1" />
          <div className="flex gap-2">
            {[-1, 1].map((d) => (
              <button key={d} type="button" onClick={() => setI((v) => (v + d + RASGOS.length) % RASGOS.length)} aria-label={d < 0 ? "Anterior" : "Siguiente"} className="grid size-11 place-items-center rounded-full border border-white/20 text-white transition hover:bg-white/10">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d={d < 0 ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* C. Antes y ahora, en texto */
export function DistintoAntes() {
  const [ahora, setAhora] = useState(true);
  return (
    <div className="e-wrap">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Titulo a="Deja la libreta." b="Mira la diferencia." />
        <div className="nav glass claro self-start md:self-auto" data-r>
          {[
            [false, "Antes"],
            [true, "Con Gestaly"],
          ].map(([c, t]) => (
            <button key={t as string} type="button" aria-pressed={ahora === c} onClick={() => setAhora(c as boolean)}>
              {t as string}
            </button>
          ))}
        </div>
      </div>
      <div className="glass mt-8 divide-y divide-black/[0.06] overflow-hidden p-0">
        {RASGOS.slice(0, 6).map((x, i) => (
          <div key={x.id} className="grid gap-2 px-6 py-6 sm:grid-cols-[220px_minmax(0,1fr)] sm:items-center sm:gap-8 sm:px-8" data-r style={{ ["--d" as string]: `${i * 60}ms` }}>
            <span className="lab">{x.pregunta}</span>
            <div className="relative min-h-[64px]">
              <p className={`absolute inset-0 text-[20px] leading-snug text-[#8a949e] line-through decoration-[#c95c5c]/60 decoration-2 transition-all duration-500 sm:text-[24px] ${ahora ? "translate-y-2 opacity-0" : "opacity-100"}`}>{x.antes}</p>
              <div className={`transition-all duration-500 ${ahora ? "opacity-100" : "-translate-y-2 opacity-0"}`}>
                <b className="block text-[20px] leading-snug sm:text-[24px]">{x.t}</b>
                <span className="muted text-[14.5px]">{x.d}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* D. Números que cuentan */
function Cuenta({ hasta, prefijo = "", sufijo = "" }: { hasta: number; prefijo?: string; sufijo?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const paso = (t: number) => {
        const k = Math.min((t - t0) / 1400, 1);
        setV(Math.round(hasta * (1 - (1 - k) ** 3)));
        if (k < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [hasta]);
  return (
    <span ref={ref}>
      {prefijo}
      {v}
      {sufijo}
    </span>
  );
}

export function DistintoNumeros() {
  const nums = [
    { n: 0, pre: "$", t: "de comisión por cita o por cliente nuevo", d: "Tus clientes son tuyos." },
    { n: 5, t: "formas de pagarle a tu equipo", d: "Porcentaje, monto, sueldo, sueldo más porcentaje o renta de silla." },
    { n: 4, t: "formas de cobrar", d: "Efectivo, transferencia, tarjeta o QR, con propina y pago dividido." },
    { n: 7, t: "puestos listos", d: "Titular, Administrador, Encargada, Barbero, Contador, Recepcionista y Soporte, o los tuyos." },
  ];
  return (
    <div className="e-wrap">
      <Titulo a="Más que una agenda." b="En números." />
      <div className="mt-10 grid gap-px overflow-hidden rounded-[24px] bg-black/[0.07] sm:grid-cols-2">
        {nums.map((x, i) => (
          <div key={x.t} className="bg-[#eef2f5] p-7 sm:p-10" data-r style={{ ["--d" as string]: `${i * 80}ms` }}>
            <span className="cifra block text-[96px] sm:text-[140px]">
              <Cuenta hasta={x.n} prefijo={x.pre} />
            </span>
            <b className="mt-2 block text-[19px]">{x.t}</b>
            <p className="muted mt-1 max-w-sm text-[14.5px]">{x.d}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-2" data-r>
        {EXTRAS.map((t) => (
          <span key={t} className="glass rounded-full px-4 py-2 text-[13.5px] font-semibold">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* E. Índice editorial: filas grandes que se abren */
export function DistintoIndice() {
  const [abierto, setAbierto] = useState<string | null>(RASGOS[0].id);
  return (
    <div className="e-wrap grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <Titulo a="Más que una agenda." b="Ocho razones." />
        <p className="muted mt-5 max-w-sm text-[16px]" data-r>
          Lo que una agenda no te dice: cuánto te queda, a quién le debes y si la caja cuadra.
        </p>
      </div>
      <ol className="border-t border-black/10">
        {RASGOS.map((x, k) => {
          const on = abierto === x.id;
          return (
            <li key={x.id} className="border-b border-black/10">
              <button type="button" onClick={() => setAbierto(on ? null : x.id)} onMouseEnter={() => setAbierto(x.id)} className="group flex w-full items-baseline gap-5 py-5 text-left">
                <span className="lab w-8 shrink-0">{String(k + 1).padStart(2, "0")}</span>
                <span className={`display flex-1 text-[30px] transition-colors sm:text-[44px] ${on ? "text-[#13171c]" : "text-[#13171c]/30 group-hover:text-[#13171c]/60"}`}>{x.corto}</span>
                <span className={`text-[22px] transition-transform duration-300 ${on ? "rotate-45" : ""}`}>+</span>
              </button>
              <div className={`grid transition-all duration-500 ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <div className="pb-6 pl-[52px]">
                    <b className="block text-[18px]">{x.t}</b>
                    <p className="muted mt-1 max-w-lg text-[15px]">{x.d}</p>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* F. Conversación: preguntas que contesta la app */
export function DistintoChat() {
  const pares = RASGOS.slice(0, 5);
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let t: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || t) return;
      t = setInterval(() => setN((v) => (v >= pares.length * 2 ? v : v + 1)), 900);
    }, { threshold: 0.3 });
    io.observe(el);
    return () => {
      io.disconnect();
      if (t) clearInterval(t);
    };
  }, [pares.length]);
  return (
    <div className="e-wrap grid items-start gap-10 lg:grid-cols-2">
      <div className="lg:sticky lg:top-24">
        <Titulo a="Pregúntale" b="a tu negocio." />
        <p className="muted mt-5 max-w-md text-[16px]" data-r>
          Las preguntas que te haces cada semana ya tienen respuesta, sin hacer cuentas.
        </p>
        <button type="button" onClick={() => setN(0)} className="glass mt-6 rounded-full px-4 py-2 text-[13.5px] font-semibold" data-r>
          Ver de nuevo
        </button>
      </div>
      <div ref={ref} className="glass grid gap-3 p-5 sm:p-7" style={{ borderRadius: 28 }}>
        {pares.flatMap((x, k) => [
          <div key={`${x.id}-p`} className={`chat-b max-w-[80%] justify-self-end rounded-[20px] rounded-br-md bg-[#13171c] px-4 py-3 text-[15px] text-white ${n > k * 2 ? "on" : ""}`}>
            {x.pregunta}
          </div>,
          <div key={`${x.id}-r`} className={`chat-b max-w-[88%] rounded-[20px] rounded-bl-md bg-white px-4 py-3 text-[15px] shadow-sm ${n > k * 2 + 1 ? "on" : ""}`}>
            <b className="block">{x.t}</b>
            <span className="muted text-[14px]">{x.d}</span>
          </div>,
        ])}
        {n < pares.length * 2 && (
          <div className="flex gap-1 px-2 py-1">
            {[0, 1, 2].map((k) => (
              <span key={k} className="escribe size-2 rounded-full bg-[#7d8893]" style={{ animationDelay: `${k * 150}ms` }} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* G. Encabezado con palabra que cambia */
export function DistintoRotativo() {
  const palabras = ["cuánto te quedó.", "a quién le debes.", "si la caja cuadra.", "quién te dejó plantado.", "qué día está flojo.", "qué opinan de ti."];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % palabras.length), 2200);
    return () => clearInterval(t);
  }, [palabras.length]);
  return (
    <div className="e-wrap">
      <span className="lab" data-r>
        Lo que lo hace distinto
      </span>
      <h2 className="display mt-4 text-[48px] sm:text-[88px]" data-r>
        Una agenda te dice quién viene.
        <br />
        <span className="text-[#6b7b8c]">Gestaly te dice </span>
        <span className="rota relative inline-block align-bottom">
          <span key={i} className="rota-in inline-block">
            {palabras[i]}
          </span>
        </span>
      </h2>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {RASGOS.slice(0, 8).map((x, k) => (
          <div key={x.id} className="glass luz tilt foco p-5" data-r style={{ ["--d" as string]: `${(k % 4) * 70}ms` }}>
            <span className="lab">{x.corto}</span>
            <p className="mt-3 text-[15px] font-semibold leading-snug">{x.t}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* H. Bento solo con tipografía */
export function DistintoBento() {
  const r = Object.fromEntries(RASGOS.map((x) => [x.id, x]));
  const Tile = ({ id, className = "", oscuro, grande }: { id: string; className?: string; oscuro?: boolean; grande?: boolean }) => (
    <div className={`${oscuro ? "oscuro" : "glass"} luz flex flex-col justify-between p-7 ${className}`} data-r>
      <span className="lab">{r[id].corto}</span>
      <div className="mt-10">
        <b className={`display block ${grande ? "text-[48px] sm:text-[72px]" : "text-[32px] sm:text-[40px]"}`}>{r[id].t}</b>
        <p className={`mt-3 max-w-md text-[14.5px] ${oscuro ? "text-white/70" : "muted"}`}>{r[id].d}</p>
      </div>
    </div>
  );
  return (
    <div className="e-wrap">
      <Titulo a="Más que una agenda." b="Tu negocio con números." />
      <div className="mt-10 grid gap-4 md:grid-cols-6">
        <Tile id="ganancia" grande oscuro className="md:col-span-4 md:row-span-2" />
        <Tile id="corte" className="md:col-span-2" />
        <Tile id="comisiones" className="md:col-span-2" />
        <Tile id="linea" className="md:col-span-3" />
        <Tile id="meta" className="md:col-span-3" />
        <Tile id="resenas" className="md:col-span-2" />
        <Tile id="ideas" className="md:col-span-2" />
        <Tile id="historial" className="md:col-span-2" />
      </div>
    </div>
  );
}

/* I. Tarjetas que se voltean: problema al frente, respuesta atrás */
export function DistintoVoltear() {
  const [vueltas, setVueltas] = useState<Set<string>>(new Set());
  const voltear = (id: string) =>
    setVueltas((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  return (
    <div className="e-wrap">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <Titulo a="¿Te suena?" b="Toca cada una." />
        <p className="muted max-w-xs text-[14.5px]" data-r>
          Al frente, lo de todos los días. Atrás, cómo se resuelve.
        </p>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {RASGOS.map((x, k) => {
          const v = vueltas.has(x.id);
          return (
            <button key={x.id} type="button" onClick={() => voltear(x.id)} aria-pressed={v} className="voltea h-[260px] text-left" data-r style={{ ["--d" as string]: `${(k % 4) * 70}ms` }}>
              <span className={`voltea-in ${v ? "on" : ""}`}>
                <span className="voltea-c glass flex flex-col justify-between p-6">
                  <span className="lab">{x.pregunta}</span>
                  <span className="text-[21px] font-semibold leading-snug text-[#3c4650]">“{x.antes}”</span>
                  <span className="faint text-[12.5px]">Toca o pasa el cursor</span>
                </span>
                <span className="voltea-c voltea-atras oscuro flex flex-col justify-between p-6">
                  <span className="lab">{x.corto}</span>
                  <span>
                    <b className="display block text-[30px]">{x.t}</b>
                    <span className="mt-2 block text-[13.5px] text-white/70">{x.d}</span>
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* J. Texto que se ilumina al bajar */
export function DistintoIlumina() {
  const texto =
    "Una agenda te dice quién viene. Gestaly además te dice cuánto te quedó después de pagar a todos, cuánto le toca a cada quien, si la caja cuadra, quién pagó por adelantado y qué opinan de cada persona de tu equipo.";
  const palabras = texto.split(" ");
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      setP(Math.min(Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0), 1));
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const hasta = Math.round(p * palabras.length);
  return (
    <div className="e-wrap">
      <span className="lab">Lo que lo hace distinto</span>
      <div ref={ref} className="mt-6">
        <p className="max-w-5xl text-[34px] font-semibold leading-[1.18] tracking-[-0.02em] sm:text-[56px]">
          {palabras.map((w, k) => (
            <span key={k} className="transition-colors duration-300" style={{ color: k < hasta ? "#13171c" : "rgba(19,23,28,.16)" }}>
              {w}{" "}
            </span>
          ))}
        </p>
      </div>
      <div className="mt-14 flex flex-wrap gap-2">
        {RASGOS.map((x) => (
          <span key={x.id} className="glass rounded-full px-4 py-2 text-[13.5px] font-semibold">
            {x.corto}
          </span>
        ))}
      </div>
    </div>
  );
}

/* K. Carrusel horizontal de tarjetas de texto, arrastrable */
const CORTOS: [string, string][] = [
  ["La caja cuadra sola.", "Te dice cuánto debe haber y cierras con ticket."],
  ["Sabes cuánto te queda.", "Después de comisiones, sueldos y gastos."],
  ["Comisiones sin libreta.", "Cada quien cobra lo justo, como tú pagas."],
  ["Te pagan antes de llegar.", "Anticipos y cobro con QR, con tu cuenta de Stripe."],
  ["Tu meta, día por día.", "Cuánto debe vender cada quien hoy."],
  ["Reseñas por persona.", "Sabes qué opinan de cada quien."],
  ["Llena tus horas flojas.", "Ideas sacadas de tus propias ventas."],
  ["Nada se borra.", "Cada cambio queda con nombre y hora."],
];

export function DistintoCarrusel({ titulo }: { titulo?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const mover = (dir: number) => ref.current?.scrollBy({ left: dir * 296, behavior: "smooth" });
  return (
    <div>
      <div className="e-wrap flex items-end justify-between gap-6">
        {titulo ? (
          <div className="max-w-2xl" data-r>
            <span className="lab">Lo que lo hace distinto</span>
            <h2 className="display mt-3 text-[44px] sm:text-[60px]">
              Más que una agenda. <span className="text-[#6b7b8c]">Tu negocio con números.</span>
            </h2>
          </div>
        ) : (
          <Titulo a="Más que una agenda." b="Tu negocio con números." />
        )}
        <div className="hidden shrink-0 gap-2 md:flex" data-r>
          {[-1, 1].map((d) => (
            <button key={d} type="button" onClick={() => mover(d)} aria-label={d < 0 ? "Anterior" : "Siguiente"} className="glass grid size-12 place-items-center rounded-full">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d={d < 0 ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
              </svg>
            </button>
          ))}
        </div>
      </div>
      <div className="e-wrap">
      <div ref={ref} className="-mx-3 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-3 pb-8 pt-1" style={{ scrollbarWidth: "none", scrollPaddingInline: 12, maskImage: "linear-gradient(90deg, #000 calc(100% - 64px), transparent)", WebkitMaskImage: "linear-gradient(90deg, #000 calc(100% - 64px), transparent)" }}>
        {CORTOS.map(([t, d], k) => {
          const os = k % 3 === 0;
          return (
            <div key={t} className={`${os ? "oscuro" : "glass"} luz flex h-[250px] w-[260px] shrink-0 snap-start flex-col justify-between p-7 sm:w-[280px]`} style={{ borderRadius: 26 }}>
              <span className={`cifra text-[15px] ${os ? "text-white/40" : "faint"}`}>{String(k + 1).padStart(2, "0")}</span>
              <div>
                <b className="block text-[27px] font-semibold leading-[1.08] tracking-[-0.02em]">{t}</b>
                <p className={`mt-3 text-[15px] leading-snug ${os ? "text-white/65" : "muted"}`}>{d}</p>
              </div>
            </div>
          );
        })}
      </div>
      </div>
    </div>
  );
}

export const OPCIONES_DISTINTO = [
  { id: "a", t: "A. Marquesinas que corren", C: DistintoMarquesina },
  { id: "b", t: "B. Una frase grande a la vez (carrusel)", C: DistintoFrase },
  { id: "c", t: "C. Antes y con Gestaly (interruptor)", C: DistintoAntes },
  { id: "d", t: "D. Números que cuentan", C: DistintoNumeros },
  { id: "e", t: "E. Índice que se abre", C: DistintoIndice },
  { id: "f", t: "F. Conversación con tu negocio", C: DistintoChat },
  { id: "g", t: "G. Palabra que cambia", C: DistintoRotativo },
  { id: "h", t: "H. Bento de texto", C: DistintoBento },
  { id: "i", t: "I. Tarjetas que se voltean", C: DistintoVoltear },
  { id: "j", t: "J. Texto que se ilumina al bajar", C: DistintoIlumina },
  { id: "k", t: "K. Carrusel de tarjetas de texto", C: DistintoCarrusel },
];
