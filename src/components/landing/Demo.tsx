"use client";

// Demo que se puede usar: el cliente reserva, llega, se le cobra y se hace el corte de caja.
// Todo pasa en el navegador con datos de ejemplo; no se guarda nada.

import { useMemo, useRef, useState } from "react";
import { useCuenta } from "./Efectos";

export type Tipo = "barberia" | "salon" | "independiente";
type Metodo = "efectivo" | "tarjeta" | "transferencia";
type Serv = { n: string; p: number; min: number };
type Estado = "espera" | "llego" | "cobrada" | "novino";
type Cita = { id: number; h: string; cliente: string; serv: number; quien: number; estado: Estado; nueva?: boolean };
type Venta = { folio: string; total: number; propina: number; servicios: number; metodo: Metodo; quien: number };
type Paso = "reserva" | "agenda" | "cobro" | "corte";

const NEG: Record<
  Tipo,
  {
    etiqueta: string;
    nombre: string;
    equipo: string[];
    servicios: Serv[];
    extras: Serv[];
    citas: Omit<Cita, "id">[];
    ventas: Omit<Venta, "folio">[];
  }
> = {
  barberia: {
    etiqueta: "Barbería",
    nombre: "Barbería",
    equipo: ["Ana", "Karla", "Luz"],
    servicios: [
      { n: "Corte clásico", p: 150, min: 30 },
      { n: "Fade", p: 170, min: 40 },
      { n: "Corte y barba", p: 220, min: 50 },
      { n: "Barba", p: 100, min: 20 },
    ],
    extras: [
      { n: "Cera para peinar", p: 180, min: 0 },
      { n: "Ceja o diseño", p: 50, min: 10 },
    ],
    citas: [
      { h: "10:00", cliente: "Andrés M.", serv: 2, quien: 0, estado: "cobrada" },
      { h: "11:30", cliente: "Iván C.", serv: 3, quien: 1, estado: "cobrada" },
      { h: "13:00", cliente: "Raúl T.", serv: 1, quien: 2, estado: "llego" },
      { h: "16:00", cliente: "Hugo S.", serv: 0, quien: 0, estado: "espera" },
    ],
    ventas: [
      { total: 220, propina: 20, servicios: 220, metodo: "efectivo", quien: 0 },
      { total: 100, propina: 0, servicios: 100, metodo: "tarjeta", quien: 1 },
    ],
  },
  salon: {
    etiqueta: "Estética o salón",
    nombre: "Estética",
    equipo: ["Mariana", "Sofía", "Daniel"],
    servicios: [
      { n: "Corte de dama", p: 280, min: 45 },
      { n: "Tinte", p: 650, min: 90 },
      { n: "Peinado", p: 350, min: 45 },
      { n: "Manicure", p: 220, min: 40 },
    ],
    extras: [
      { n: "Tratamiento", p: 180, min: 15 },
      { n: "Diseño de uñas", p: 80, min: 15 },
    ],
    citas: [
      { h: "10:00", cliente: "Laura P.", serv: 1, quien: 0, estado: "cobrada" },
      { h: "12:00", cliente: "Fernanda R.", serv: 3, quien: 1, estado: "cobrada" },
      { h: "13:30", cliente: "Paola G.", serv: 0, quien: 2, estado: "llego" },
      { h: "17:00", cliente: "Regina V.", serv: 2, quien: 0, estado: "espera" },
    ],
    ventas: [
      { total: 650, propina: 50, servicios: 650, metodo: "tarjeta", quien: 0 },
      { total: 220, propina: 0, servicios: 220, metodo: "transferencia", quien: 1 },
    ],
  },
  independiente: {
    etiqueta: "Independiente",
    nombre: "Tu agenda",
    equipo: ["Tú"],
    servicios: [
      { n: "Corte", p: 180, min: 40 },
      { n: "Corte y barba", p: 250, min: 60 },
      { n: "Tinte", p: 600, min: 90 },
      { n: "Peinado", p: 300, min: 45 },
    ],
    extras: [{ n: "Producto para peinar", p: 160, min: 0 }],
    citas: [
      { h: "11:00", cliente: "Carlos D.", serv: 0, quien: 0, estado: "cobrada" },
      { h: "13:00", cliente: "Andrea M.", serv: 2, quien: 0, estado: "llego" },
      { h: "17:30", cliente: "Jorge P.", serv: 1, quien: 0, estado: "espera" },
    ],
    ventas: [{ total: 180, propina: 20, servicios: 180, metodo: "efectivo", quien: 0 }],
  },
};

const HORAS = ["12:00", "14:30", "15:30", "18:00", "19:00"];
const FONDO = 500;
const COMISION = 0.4;
const $ = (n: number) => "$" + n.toLocaleString("es-MX");

const PASOS: { id: Paso; n: string; t: string; d: string }[] = [
  { id: "reserva", n: "1", t: "Tu cliente reserva", d: "Desde tu enlace, sin crear cuenta. Elige servicio, persona y hora." },
  { id: "agenda", n: "2", t: "Lo ves en tu agenda", d: "La cita aparece al instante. Marca si llegó y pásala a cobrar." },
  { id: "cobro", n: "3", t: "Cobras en segundos", d: "Agrega extras, propina y forma de pago. Calcula el cambio." },
  { id: "corte", n: "4", t: "Cierras la caja", d: "Comisiones calculadas solas y corte en 3 pasos con ticket." },
];

function inicial(t: Tipo) {
  const d = NEG[t];
  return {
    citas: d.citas.map((c, i) => ({ ...c, id: i + 1 })),
    ventas: d.ventas.map((v, i) => ({ ...v, folio: `VTA-${String(31 + i).padStart(5, "0")}` })),
  };
}

export function Demo({ tipo, setTipo }: { tipo: Tipo; setTipo: (t: Tipo) => void }) {
  const d = NEG[tipo];
  const solo = d.equipo.length === 1;
  const [paso, setPaso] = useState<Paso>("reserva");
  const [{ citas, ventas }, setDatos] = useState(() => inicial(tipo));
  const [cobrando, setCobrando] = useState<number | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const [cortes, setCortes] = useState(0);

  const cambiarTipo = (t: Tipo) => {
    setTipo(t);
    setDatos(inicial(t));
    setPaso("reserva");
    setCobrando(null);
  };
  // Si cambia el tipo desde afuera (tarjetas de arriba), reinicia
  const [visto, setVisto] = useState(tipo);
  if (visto !== tipo) {
    setVisto(tipo);
    setDatos(inicial(tipo));
    setPaso("reserva");
    setCobrando(null);
  }

  const total = ventas.reduce((a, v) => a + v.total + v.propina, 0);
  const llevan = useCuenta(total);
  const porCobrar = citas.filter((c) => c.estado === "llego").length;

  const avisar = (t: string) => {
    setAviso(t);
    setTimeout(() => setAviso((x) => (x === t ? null : x)), 2600);
  };

  const ventana = useRef<HTMLDivElement>(null);
  const ir = (p: Paso) => {
    setPaso(p);
    const el = ventana.current;
    if (el && el.getBoundingClientRect().top < 60) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div>
      {/* Tipo de negocio */}
      <div className="flex flex-wrap justify-center gap-2" data-r>
        {(Object.keys(NEG) as Tipo[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => cambiarTipo(t)}
            aria-pressed={tipo === t}
            className={`pick rounded-full px-4 py-2 text-[14px] font-semibold ${
              tipo === t ? "bg-[#13171c] text-white shadow-lg" : "bg-white/70 text-[#56616c] ring-1 ring-[#13171c]/10"
            }`}
          >
            {NEG[t].etiqueta}
          </button>
        ))}
      </div>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        {/* Pasos */}
        <ol className="grid grid-cols-4 gap-2 lg:grid-cols-1 lg:gap-3" data-r="izq">
          {PASOS.map((p) => {
            const on = paso === p.id;
            return (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => ir(p.id)}
                  className={`pick luz w-full rounded-[18px] p-3 text-left lg:p-4 ${on ? "oscuro" : "glass"}`}
                  style={on ? undefined : { borderRadius: 18 }}
                >
                  <span className={`cifra block text-[22px] lg:inline lg:text-[26px] ${on ? "" : "text-[#9aa6b1]"}`}>{p.n}</span>
                  <b className="mt-1 block text-[12px] leading-tight sm:text-[13px] lg:ml-3 lg:mt-0 lg:inline lg:text-[15px]">{p.t}</b>
                  <span className={`mt-2 hidden text-[13.5px] leading-snug lg:block ${on ? "text-white/70" : "muted"}`}>{p.d}</span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Ventana de la app */}
        <div ref={ventana} className="glass relative scroll-mt-20 overflow-hidden p-0" style={{ boxShadow: "var(--e-pop), var(--e-hi)" }} data-r="zoom">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#13171c]/[0.07] px-4 py-3 sm:px-5">
            <div>
              <b className="text-[15px]">{d.nombre}</b>
              <span className="faint block text-[12px]">Demo con datos de ejemplo</span>
            </div>
            <div className="flex items-center gap-4 text-right">
              <div>
                <span className="lab">Hoy llevan</span>
                <span className="cifra block text-[26px]">{$(llevan)}</span>
              </div>
              <div className="hidden sm:block">
                <span className="lab">Por cobrar</span>
                <span className="cifra block text-[26px]">{porCobrar}</span>
              </div>
            </div>
          </div>

          <p className="muted px-4 pt-3 text-[13.5px] lg:hidden">{PASOS.find((p) => p.id === paso)!.d}</p>

          <div className="min-h-[520px] p-4 sm:p-5" key={`${tipo}-${paso}-${cortes}`}>
            <div className="entra">
              {paso === "reserva" && (
                <Reserva
                  d={d}
                  solo={solo}
                  ocupadas={citas}
                  onReservar={(c) => {
                    setDatos((x) => ({
                      ...x,
                      citas: [...x.citas.map((y) => ({ ...y, nueva: false })), { ...c, id: Date.now(), estado: "espera", nueva: true }],
                    }));
                    avisar("Cita reservada. El aviso para WhatsApp ya está listo.");
                  }}
                  onVer={() => ir("agenda")}
                />
              )}
              {paso === "agenda" && (
                <Agenda
                  d={d}
                  solo={solo}
                  citas={citas}
                  onEstado={(id, e) => {
                    setDatos((x) => ({ ...x, citas: x.citas.map((c) => (c.id === id ? { ...c, estado: e } : c)) }));
                    if (e === "llego") avisar("Listo. Ya puedes cobrarle.");
                  }}
                  onCobrar={(id) => {
                    setCobrando(id);
                    ir("cobro");
                  }}
                  onReservar={() => ir("reserva")}
                />
              )}
              {paso === "cobro" && (
                <Cobro
                  d={d}
                  solo={solo}
                  cita={citas.find((c) => c.id === cobrando) ?? citas.find((c) => c.estado === "llego") ?? null}
                  folio={`VTA-${String(31 + ventas.length).padStart(5, "0")}`}
                  onCobrar={(v, citaId) => {
                    setDatos((x) => ({
                      ventas: [...x.ventas, v],
                      citas: x.citas.map((c) => (c.id === citaId ? { ...c, estado: "cobrada" } : c)),
                    }));
                    setCobrando(null);
                  }}
                  onCorte={() => ir("corte")}
                  onAgenda={() => ir("agenda")}
                />
              )}
              {paso === "corte" && (
                <Corte
                  d={d}
                  solo={solo}
                  ventas={ventas}
                  onOtra={() => {
                    setDatos(inicial(tipo));
                    setCortes((n) => n + 1);
                    ir("reserva");
                  }}
                />
              )}
            </div>
          </div>

        </div>
      </div>
      {aviso && (
        <div className="pointer-events-none fixed inset-x-0 bottom-6 z-40 flex justify-center px-4">
          <div className="pop flex items-center gap-2.5 rounded-full bg-[#13171c] py-2 pl-2 pr-4 text-[13.5px] text-white shadow-xl">
            <Palomita />
            {aviso}
          </div>
        </div>
      )}
    </div>
  );
}

function Palomita({ oscuro = false }: { oscuro?: boolean }) {
  return (
    <span className={`grid size-6 shrink-0 place-items-center rounded-full ${oscuro ? "bg-[#13171c] text-white" : "bg-white text-[#13171c]"}`}>
      <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3.5 8.5l3 3 6-7" />
      </svg>
    </span>
  );
}

const ini = (n: string) => n.slice(0, 1);
const COLORES = ["#4b6274", "#7a5c48", "#5b5170"];

function Avatar({ n, i }: { n: string; i: number }) {
  return (
    <span className="grid size-8 shrink-0 place-items-center rounded-full text-[13px] font-semibold text-white" style={{ background: COLORES[i % 3] }}>
      {ini(n)}
    </span>
  );
}

/* ---------- 1. Reserva (lo que ve el cliente) ---------- */

function Reserva({
  d,
  solo,
  ocupadas,
  onReservar,
  onVer,
}: {
  d: (typeof NEG)[Tipo];
  solo: boolean;
  ocupadas: Cita[];
  onReservar: (c: Omit<Cita, "id" | "estado">) => void;
  onVer: () => void;
}) {
  const [s, setS] = useState<number | null>(null);
  const [q, setQ] = useState<number | null>(solo ? 0 : null);
  const [h, setH] = useState<string | null>(null);
  const [nombre, setNombre] = useState("");
  const [listo, setListo] = useState<Omit<Cita, "id" | "estado"> | null>(null);
  const etapa = s === null ? 0 : q === null ? 1 : h === null ? 2 : 3;
  const libres = HORAS.filter((x) => !ocupadas.some((c) => c.h === x && c.quien === q));

  return (
    <div className="grid items-center gap-6 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)]">
      {/* Celular del cliente, con el estilo oscuro de la página de reservas */}
      <div className="mx-auto w-full max-w-[300px] rounded-[34px] bg-[#16191d] p-[7px] shadow-2xl">
        <div className="min-h-[470px] rounded-[28px] bg-[#1e2227] p-4 text-white">
          <p className="text-center font-[family-name:var(--font-display)] text-[22px] font-extrabold uppercase tracking-wide">{d.nombre}</p>
          {listo ? (
            <div className="entra mt-6 text-center">
              <span className="pop mx-auto grid size-14 place-items-center rounded-full bg-white text-[#13171c]">
                <svg viewBox="0 0 16 16" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3.5 8.5l3 3 6-7" />
                </svg>
              </span>
              <p className="mt-4 text-[19px] font-semibold">¡Listo, te esperamos!</p>
              <p className="mt-1 text-[14px] text-white/60">
                Hoy a las {listo.h} {solo ? "" : `con ${d.equipo[listo.quien]}`}
              </p>
              <div className="mt-5 rounded-2xl bg-[#2a2f35] p-3 text-left text-[13px] leading-snug">
                <span className="text-[11px] uppercase tracking-widest text-white/40">Te llegará por WhatsApp</span>
                <p className="mt-1.5 rounded-xl rounded-tl-sm bg-[#2f6b4f] px-3 py-2">
                  Hola {listo.cliente}, tu cita de {d.servicios[listo.serv].n} quedó para hoy a las {listo.h}. Si necesitas cambiarla, usa este enlace.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setS(null);
                  setQ(solo ? 0 : null);
                  setH(null);
                  setListo(null);
                }}
                className="pick mt-4 text-[13px] text-white/60 underline underline-offset-4"
              >
                Reservar otra
              </button>
            </div>
          ) : (
            <>
              <div className="mt-3 flex gap-1">
                {[0, 1, 2, 3].map((k) => (
                  <span key={k} className="h-1 flex-1 rounded-full transition-colors duration-500" style={{ background: k <= etapa ? "#fff" : "#3a4047" }} />
                ))}
              </div>
              <p className="mt-4 text-[17px] font-semibold">
                {["¿Qué te hacemos hoy?", "¿Quién te atiende?", "¿A qué hora?", "¿A nombre de quién?"][etapa]}
              </p>
              <div className="entra mt-3 grid gap-2" key={etapa}>
                {etapa === 0 &&
                  d.servicios.map((x, k) => (
                    <button
                      key={x.n}
                      type="button"
                      onClick={() => setS(k)}
                      className={`pick flex items-center justify-between rounded-xl bg-[#2a2f35] px-3 py-2.5 text-left hover:bg-[#333941] ${k === 0 ? "aqui" : ""}`}
                    >
                      <span>
                        <span className="block text-[14px]">{x.n}</span>
                        <span className="text-[12px] text-white/45">{x.min} min</span>
                      </span>
                      <span className="flex items-center gap-2 font-semibold">
                        {$(x.p)}
                        <span className="grid size-6 place-items-center rounded-full border border-white/25 text-[15px] leading-none">+</span>
                      </span>
                    </button>
                  ))}
                {etapa === 1 &&
                  d.equipo.map((n, k) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setQ(k)}
                      className={`pick flex items-center gap-3 rounded-xl bg-[#2a2f35] px-3 py-2.5 text-left hover:bg-[#333941] ${k === 0 ? "aqui" : ""}`}
                    >
                      <Avatar n={n} i={k} />
                      <span className="text-[14px]">{n}</span>
                    </button>
                  ))}
                {etapa === 2 && (
                  <div className="flex flex-wrap gap-2">
                    {libres.map((x, k) => (
                      <button
                        key={x}
                        type="button"
                        onClick={() => setH(x)}
                        className={`pick rounded-full border border-white/20 px-4 py-2 text-[14px] hover:bg-white hover:text-[#13171c] ${k === 0 ? "aqui" : ""}`}
                      >
                        {x}
                      </button>
                    ))}
                  </div>
                )}
                {etapa === 3 && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const c = { h: h!, cliente: nombre.trim() || "Tu cliente", serv: s!, quien: q! };
                      setListo(c);
                      onReservar(c);
                    }}
                  >
                    <input
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      placeholder="Escribe un nombre"
                      maxLength={24}
                      className="w-full rounded-xl bg-[#2a2f35] px-3 py-3 text-[14px] text-white outline-none placeholder:text-white/35 focus:ring-2 focus:ring-white/40"
                    />
                    <p className="mt-2 text-[12px] text-white/45">Sin crear cuenta. Solo nombre y WhatsApp.</p>
                    <button type="submit" className="pick aqui mt-4 flex w-full items-center justify-between rounded-2xl bg-[#eef1f4] py-3 pl-4 pr-3 font-semibold text-[#13171c]">
                      Reservar cita
                      <span className="text-[13px] text-[#56616c]">{$(d.servicios[s!].p)}</span>
                    </button>
                  </form>
                )}
              </div>
              {etapa > 0 && (
                <button
                  type="button"
                  className="pick mt-4 text-[13px] text-white/55"
                  onClick={() => (etapa === 3 ? setH(null) : etapa === 2 ? (solo ? setS(null) : setQ(null)) : setS(null))}
                >
                  ← Atrás
                </button>
              )}
            </>
          )}
        </div>
      </div>

      <div className="text-center md:text-left">
        <span className="lab">Lo que ve tu cliente</span>
        <p className="titulo mt-2">{listo ? "Ya está en tu agenda." : "Pruébalo: reserva una cita como si fueras tu cliente."}</p>
        <p className="muted mt-3 text-[14.5px]">
          {listo
            ? "Gestaly bloquea ese horario, prepara la confirmación y te la deja lista para mandar por WhatsApp con un toque."
            : "Es tu propia página con tu enlace. Tu cliente la abre desde Instagram, WhatsApp o Google y aparta su lugar sin llamarte."}
        </p>
        {listo && (
          <button type="button" onClick={onVer} className="bt brilla mt-5">
            Ver en la agenda
            <span className="fl">→</span>
          </button>
        )}
      </div>
    </div>
  );
}

/* ---------- 2. Agenda ---------- */

function Agenda({
  d,
  solo,
  citas,
  onEstado,
  onCobrar,
  onReservar,
}: {
  d: (typeof NEG)[Tipo];
  solo: boolean;
  citas: Cita[];
  onEstado: (id: number, e: Estado) => void;
  onCobrar: (id: number) => void;
  onReservar: () => void;
}) {
  const orden = [...citas].sort((a, b) => a.h.localeCompare(b.h));
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="lab">Agenda de hoy</span>
          <p className="titulo mt-1">{citas.length} citas</p>
        </div>
        <button type="button" onClick={onReservar} className="bt sec solo pick">
          + Nueva cita
        </button>
      </div>
      <ul className="mt-4 grid gap-2.5">
        {orden.map((c) => {
          const s = d.servicios[c.serv];
          return (
            <li
              key={c.id}
              className={`luz flex flex-wrap items-center gap-3 rounded-2xl border p-3 transition-all duration-500 sm:flex-nowrap ${
                c.nueva ? "pop border-[#4b6274]/40 bg-white shadow-lg" : "border-white/80 bg-white/55"
              } ${c.estado === "cobrada" || c.estado === "novino" ? "opacity-60" : ""}`}
            >
              <span className="cifra w-14 shrink-0 text-[22px]">{c.h}</span>
              <span className="h-9 w-[3px] shrink-0 rounded-full" style={{ background: COLORES[c.quien % 3] }} />
              <div className="min-w-0 flex-1">
                <b className="block truncate text-[14.5px]">
                  {c.cliente}
                  {c.nueva && <span className="chip ml-2 align-middle">Reservó en línea</span>}
                </b>
                <span className="muted text-[13px]">
                  {s.n}
                  {solo ? "" : `, con ${d.equipo[c.quien]}`}
                </span>
              </div>
              <div className="flex w-full justify-end gap-2 sm:w-auto">
                {c.estado === "espera" && (
                  <>
                    <button type="button" onClick={() => onEstado(c.id, "novino")} className="pick rounded-full px-3 py-1.5 text-[13px] text-[#56616c] ring-1 ring-[#13171c]/12 hover:bg-white">
                      No vino
                    </button>
                    <button
                      type="button"
                      onClick={() => onEstado(c.id, "llego")}
                      className={`pick rounded-full bg-[#13171c] px-3.5 py-1.5 text-[13px] font-semibold text-white ${c.nueva ? "aqui" : ""}`}
                    >
                      Llegó
                    </button>
                  </>
                )}
                {c.estado === "llego" && (
                  <button type="button" onClick={() => onCobrar(c.id)} className="pick aqui rounded-full bg-[#13171c] px-4 py-1.5 text-[13px] font-semibold text-white">
                    Cobrar {$(s.p)}
                  </button>
                )}
                {c.estado === "cobrada" && <span className="chip">Cobrada</span>}
                {c.estado === "novino" && <span className="chip">No vino</span>}
              </div>
            </li>
          );
        })}
      </ul>
      <p className="faint mt-4 text-[12.5px]">En la app también la ves por persona, por semana o en línea del tiempo.</p>
    </div>
  );
}

/* ---------- 3. Cobro ---------- */

function Cobro({
  d,
  solo,
  cita,
  folio,
  onCobrar,
  onCorte,
  onAgenda,
}: {
  d: (typeof NEG)[Tipo];
  solo: boolean;
  cita: Cita | null;
  folio: string;
  onCobrar: (v: Venta, citaId: number | null) => void;
  onCorte: () => void;
  onAgenda: () => void;
}) {
  const [servs, setServs] = useState<number[]>(cita ? [cita.serv] : [0]);
  const [extras, setExtras] = useState<number[]>([]);
  const [prop, setProp] = useState(0);
  const [metodo, setMetodo] = useState<Metodo>("efectivo");
  const [recibido, setRecibido] = useState<number | null>(null);
  const [ticket, setTicket] = useState<Venta | null>(null);
  const quien = cita?.quien ?? 0;

  const subtotal = servs.reduce((a, k) => a + d.servicios[k].p, 0) + extras.reduce((a, k) => a + d.extras[k].p, 0);
  const propina = Math.round((subtotal * prop) / 100);
  const total = subtotal + propina;
  const cambio = recibido !== null ? recibido - total : null;
  const billetes = useMemo(() => [total, Math.ceil(total / 100) * 100, Math.ceil(total / 500) * 500, 1000].filter((x, i, a) => x >= total && a.indexOf(x) === i).slice(0, 4), [total]);
  const verTotal = useCuenta(total, 400);

  if (ticket) {
    return (
      <div className="grid items-center gap-6 md:grid-cols-2">
        <div className="pop mx-auto w-full max-w-[290px] rounded-2xl bg-white p-5 font-[family-name:var(--font-mono)] text-[12.5px] shadow-xl">
          <p className="text-center text-[13px] font-semibold">{d.nombre.toUpperCase()}</p>
          <p className="faint text-center">Folio {ticket.folio}</p>
          <div className="my-3 border-t border-dashed border-[#13171c]/20" />
          {servs.map((k, i) => (
            <p key={i} className="flex justify-between">
              <span>{d.servicios[k].n}</span>
              <span>{$(d.servicios[k].p)}</span>
            </p>
          ))}
          {extras.map((k) => (
            <p key={k} className="flex justify-between">
              <span>{d.extras[k].n}</span>
              <span>{$(d.extras[k].p)}</span>
            </p>
          ))}
          {ticket.propina > 0 && (
            <p className="flex justify-between">
              <span>Propina</span>
              <span>{$(ticket.propina)}</span>
            </p>
          )}
          <div className="my-3 border-t border-dashed border-[#13171c]/20" />
          <p className="flex justify-between text-[14px] font-semibold">
            <span>Total</span>
            <span>{$(ticket.total + ticket.propina)}</span>
          </p>
          <p className="faint mt-1 flex justify-between">
            <span>Pago</span>
            <span className="capitalize">{ticket.metodo}</span>
          </p>
          {!solo && (
            <p className="faint flex justify-between">
              <span>Atendió</span>
              <span>{d.equipo[ticket.quien]}</span>
            </p>
          )}
        </div>
        <div className="text-center md:text-left">
          <span className="lab">Venta registrada</span>
          <p className="titulo mt-2">Con folio, ligada a la caja y a quien atendió.</p>
          <p className="muted mt-3 text-[14.5px]">
            {solo
              ? "Se suma a lo que llevas hoy. Nada se borra: si hay que corregir, queda el motivo en el historial."
              : `La comisión de ${d.equipo[ticket.quien]} ya quedó calculada. Nada se borra: si hay que corregir, queda el motivo en el historial.`}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
            <button type="button" onClick={onCorte} className="bt brilla">
              Ir al corte de caja <span className="fl">→</span>
            </button>
            <button type="button" onClick={onAgenda} className="bt sec solo">
              Volver a la agenda
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_260px]">
      <div>
        <div className="flex items-center gap-3">
          {cita ? <Avatar n={d.equipo[quien]} i={quien} /> : null}
          <div>
            <span className="lab">{cita ? `Cobro a ${cita.cliente}` : "Cobro rápido"}</span>
            <p className="text-[14px] font-semibold">{solo ? "Atiendes tú" : `Atendió ${d.equipo[quien]}`}</p>
          </div>
        </div>

        <p className="lab mt-5">Servicios</p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {d.servicios.map((x, k) => {
            const n = servs.filter((y) => y === k).length;
            return (
              <button
                key={x.n}
                type="button"
                onClick={() => setServs((a) => (n ? a.filter((y) => y !== k) : [...a, k]))}
                className={`pick flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-[14px] ${
                  n ? "bg-[#13171c] text-white" : "bg-white/60 ring-1 ring-[#13171c]/8 hover:bg-white"
                }`}
              >
                {x.n}
                <b>{$(x.p)}</b>
              </button>
            );
          })}
        </div>

        <p className="lab mt-5">Agregar</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {d.extras.map((x, k) => {
            const on = extras.includes(k);
            return (
              <button
                key={x.n}
                type="button"
                onClick={() => setExtras((a) => (on ? a.filter((y) => y !== k) : [...a, k]))}
                className={`pick rounded-full px-3.5 py-1.5 text-[13px] ${on ? "bg-[#13171c] text-white" : "bg-white/60 ring-1 ring-[#13171c]/10 hover:bg-white"}`}
              >
                {on ? "✓" : "+"} {x.n} {$(x.p)}
              </button>
            );
          })}
        </div>

        <p className="lab mt-5">Propina</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {[0, 10, 15, 20].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setProp(p)}
              className={`pick rounded-full px-3.5 py-1.5 text-[13px] ${prop === p ? "bg-[#13171c] text-white" : "bg-white/60 ring-1 ring-[#13171c]/10 hover:bg-white"}`}
            >
              {p === 0 ? "Sin propina" : `${p}%`}
            </button>
          ))}
        </div>

        <p className="lab mt-5">Forma de pago</p>
        <div className="nav glass claro mt-2 inline-flex">
          {(["efectivo", "tarjeta", "transferencia"] as Metodo[]).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={metodo === m}
              onClick={() => {
                setMetodo(m);
                setRecibido(null);
              }}
              className="capitalize"
            >
              {m}
            </button>
          ))}
        </div>
        {metodo === "efectivo" && (
          <div className="entra mt-3 flex flex-wrap items-center gap-2">
            <span className="muted text-[13px]">Te pagó con</span>
            {billetes.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setRecibido(b)}
                className={`pick rounded-full px-3 py-1.5 text-[13px] font-semibold ${recibido === b ? "bg-[#4b6274] text-white" : "bg-white/70 ring-1 ring-[#13171c]/10"}`}
              >
                {b === total ? "Exacto" : $(b)}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="oscuro flex flex-col p-5">
        <span className="lab">Total</span>
        <span className="cifra mt-1 text-[54px]">{$(verTotal)}</span>
        <div className="mt-3 grid gap-1 text-[13px] text-white/70">
          <p className="flex justify-between">
            <span>Servicios y productos</span>
            <span>{$(subtotal)}</span>
          </p>
          <p className="flex justify-between">
            <span>Propina</span>
            <span>{$(propina)}</span>
          </p>
          {cambio !== null && cambio >= 0 && (
            <p className="pop mt-2 flex justify-between rounded-lg bg-white/10 px-2 py-1.5 font-semibold text-white">
              <span>Cambio</span>
              <span>{$(cambio)}</span>
            </p>
          )}
        </div>
        <button
          type="button"
          disabled={subtotal === 0}
          onClick={() => {
            const v: Venta = { folio, total: subtotal, propina, servicios: subtotal, metodo, quien };
            setTicket(v);
            onCobrar(v, cita?.id ?? null);
          }}
          className="pick aqui mt-auto flex items-center justify-between rounded-full bg-white py-2 pl-5 pr-2 pt-2 font-semibold text-[#13171c] disabled:opacity-40 md:mt-6"
          style={{ marginTop: 24 }}
        >
          Cobrar
          <span className="grid size-9 place-items-center rounded-full bg-[#13171c] text-white">→</span>
        </button>
      </div>
    </div>
  );
}

/* ---------- 4. Corte de caja ---------- */

function Corte({ d, solo, ventas, onOtra }: { d: (typeof NEG)[Tipo]; solo: boolean; ventas: Venta[]; onOtra: () => void }) {
  const [etapa, setEtapa] = useState(0); // 0 resumen, 1 repartir, 2 contar, 3 cerrado
  const [pagarEf, setPagarEf] = useState(true);
  const [falta, setFalta] = useState<number | null>(null);
  const [motivo, setMotivo] = useState<string | null>(null);

  const por = (m: Metodo) => ventas.filter((v) => v.metodo === m).reduce((a, v) => a + v.total + v.propina, 0);
  const total = ventas.reduce((a, v) => a + v.total + v.propina, 0);
  const pagos = d.equipo.map((n, i) => {
    const vs = ventas.filter((v) => v.quien === i);
    const com = Math.round(vs.reduce((a, v) => a + v.servicios, 0) * COMISION);
    const prop = vs.reduce((a, v) => a + v.propina, 0);
    return { n, i, com, prop, total: com + prop };
  });
  const aEquipo = solo ? 0 : pagos.reduce((a, p) => a + p.total, 0);
  const esperado = FONDO + por("efectivo") - (pagarEf ? aEquipo : 0);
  const contado = esperado - (falta ?? 0);
  const queda = total - aEquipo;
  const verQueda = useCuenta(queda);

  const pasos = ["Repartir", "Contar", "Cerrar"];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="lab">Caja de hoy</span>
          <p className="titulo mt-1">
            {ventas.length} ventas, {$(total)}
          </p>
        </div>
        <div className="flex gap-1.5">
          {pasos.map((p, k) => (
            <span
              key={p}
              className={`rounded-full px-3 py-1 text-[12.5px] font-semibold transition-colors duration-500 ${
                etapa > k ? "bg-[#13171c] text-white" : etapa === k + 1 ? "bg-[#4b6274] text-white" : "bg-white/60 text-[#7d8893]"
              }`}
            >
              {k + 1}. {p}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2" key={etapa}>
        {/* Izquierda: lo que entró */}
        <div className="entra rounded-2xl bg-white/55 p-4 ring-1 ring-white">
          <span className="lab">Lo que entró</span>
          {(["efectivo", "tarjeta", "transferencia"] as Metodo[]).map((m) => (
            <p key={m} className="linea mt-2 flex justify-between pt-2 text-[14px] first-of-type:border-0">
              <span className="muted capitalize">{m}</span>
              <b>{$(por(m))}</b>
            </p>
          ))}
          <p className="linea mt-2 flex justify-between pt-2 text-[14px]">
            <span className="muted">Fondo de caja</span>
            <b>{$(FONDO)}</b>
          </p>
          <div className="oscuro mt-4 p-4">
            <span className="lab">{solo ? "Te queda hoy" : "Le queda al negocio"}</span>
            <span className="cifra mt-1 block text-[40px]">{$(verQueda)}</span>
            <span className="text-[12.5px] text-white/60">{solo ? "Sin comisiones que repartir: todo es tuyo." : "Después de comisiones y propinas del equipo."}</span>
          </div>
        </div>

        {/* Derecha: el corte */}
        <div className="entra rounded-2xl bg-white/55 p-4 ring-1 ring-white" style={{ animationDelay: "80ms" }}>
          {etapa === 0 && (
            <>
              <span className="lab">{solo ? "Tu día" : "Comisiones de hoy"}</span>
              {solo ? (
                <p className="muted mt-3 text-[14px]">
                  Cuando trabajas solo, el corte te dice cuánto efectivo debe haber y cuánto ganaste hoy. Listo en un minuto.
                </p>
              ) : (
                <ul className="mt-2">
                  {pagos.map((p) => (
                    <li key={p.n} className="linea flex items-center gap-3 py-2.5 first:border-0">
                      <Avatar n={p.n} i={p.i} />
                      <span className="flex-1 text-[14px]">
                        {p.n}
                        <span className="faint block text-[12px]">
                          40% de servicios{p.prop ? ` más ${$(p.prop)} de propina` : ""}
                        </span>
                      </span>
                      <b className="text-[15px]">{$(p.total)}</b>
                    </li>
                  ))}
                </ul>
              )}
              <button type="button" onClick={() => setEtapa(solo ? 2 : 1)} className="bt brilla aqui mt-5 w-full justify-between">
                Hacer corte de caja <span className="fl">→</span>
              </button>
            </>
          )}

          {etapa === 1 && (
            <>
              <span className="lab">Paso 1. Repartir</span>
              <p className="muted mt-2 text-[14px]">¿Pagas hoy al equipo con el efectivo de la caja?</p>
              <div className="mt-3 grid gap-2">
                {[
                  [true, `Sí, pagar ${$(aEquipo)} en efectivo`],
                  [false, "No, se queda pendiente"],
                ].map(([v, t]) => (
                  <button
                    key={String(v)}
                    type="button"
                    onClick={() => setPagarEf(v as boolean)}
                    className={`pick rounded-xl px-3 py-2.5 text-left text-[14px] ${pagarEf === v ? "bg-[#13171c] text-white" : "bg-white/70 ring-1 ring-[#13171c]/10"}`}
                  >
                    {t as string}
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => setEtapa(2)} className="bt aqui mt-5 w-full justify-between">
                Siguiente: contar <span className="fl">→</span>
              </button>
            </>
          )}

          {etapa === 2 && (
            <>
              <span className="lab">{solo ? "Paso 1. Contar" : "Paso 2. Contar"}</span>
              <p className="mt-2 text-[14px]">
                Debe haber <b className="cifra text-[22px]">{$(esperado)}</b> en efectivo.
              </p>
              <p className="muted mt-2 text-[13.5px]">¿Cuánto contaste?</p>
              <div className="mt-2 grid gap-2">
                {[
                  [0, `${$(esperado)}, cuadra exacto`],
                  [50, `${$(esperado - 50)}, faltan $50`],
                ].map(([v, t]) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => {
                      setFalta(v as number);
                      setMotivo(null);
                    }}
                    className={`pick rounded-xl px-3 py-2.5 text-left text-[14px] ${falta === v ? "bg-[#13171c] text-white" : "bg-white/70 ring-1 ring-[#13171c]/10"} ${v === 0 && falta === null ? "aqui" : ""}`}
                  >
                    {t as string}
                  </button>
                ))}
              </div>
              {falta === 50 && (
                <div className="entra mt-3">
                  <p className="muted text-[13px]">Si falta dinero, el corte te pide decidir qué pasó:</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {["Lo pone quien cerró", "Error de cambio", "Lo reviso después"].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMotivo(m)}
                        className={`pick rounded-full px-3 py-1.5 text-[12.5px] ${motivo === m ? "bg-[#4b6274] text-white" : "bg-white/70 ring-1 ring-[#13171c]/10"}`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <button
                type="button"
                disabled={falta === null || (falta > 0 && !motivo)}
                onClick={() => setEtapa(3)}
                className="bt mt-5 w-full justify-between disabled:opacity-40"
              >
                {solo ? "Siguiente: cerrar" : "Paso 3: cerrar"} <span className="fl">→</span>
              </button>
            </>
          )}

          {etapa === 3 && (
            <div className="text-center">
              <span className="pop mx-auto grid size-14 place-items-center rounded-full bg-[#13171c] text-white">
                <svg viewBox="0 0 16 16" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3.5 8.5l3 3 6-7" />
                </svg>
              </span>
              <p className="titulo mt-3">Corte cerrado</p>
              <p className="muted mt-1 text-[13.5px]">
                Folio C-00048. Contado {$(contado)}
                {falta ? `, faltante de $50: ${motivo?.toLowerCase()}` : ", sin diferencias"}.
              </p>
              <p className="muted mt-3 text-[13.5px]">Sale el ticket y el PDF, y queda en tus movimientos. Nadie lo puede cambiar después.</p>
              <button type="button" onClick={onOtra} className="bt sec mt-5">
                Empezar de nuevo <span className="fl">↺</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
