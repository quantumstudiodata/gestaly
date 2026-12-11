"use client";

// Pantallas completas de la app para las propuestas E, F y G.
// Todo es de ejemplo: nombres, servicios, montos y horarios.

import { useState } from "react";

export type Pantalla = "agenda" | "cobro" | "movimientos" | "analitica";

export const PANTALLAS: { id: Pantalla; nombre: string; url: string }[] = [
  { id: "agenda", nombre: "Agenda", url: "app.gestally.com/citas" },
  { id: "cobro", nombre: "Cobrar", url: "app.gestally.com/cobrar" },
  {
    id: "movimientos",
    nombre: "Movimientos",
    url: "app.gestally.com/movimientos",
  },
  { id: "analitica", nombre: "Analítica", url: "app.gestally.com/analitica" },
];

const mono = "font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint";
const money = (n: number) => `$${Math.abs(n).toLocaleString("es-MX")}`;
const PROS = ["Luis", "Beto", "Sam"];

function Icon({
  n,
  className = "size-4",
}: {
  n: Pantalla | "inicio";
  className?: string;
}) {
  const p: Record<string, React.ReactNode> = {
    inicio: <path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" />,
    agenda: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </>
    ),
    cobro: (
      <>
        <rect x="2" y="6" width="20" height="13" rx="2" />
        <path d="M2 10h20M6 15h4" />
      </>
    ),
    movimientos: <path d="M4 7h13l-3-3M20 17H7l3 3" />,
    analitica: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  };
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {p[n]}
    </svg>
  );
}

/** Marco de navegador con la barra lateral de la app. */
export function AppShell({
  activa,
  onNav,
  children,
  className = "",
}: {
  activa: Pantalla;
  onNav?: (p: Pantalla) => void;
  children: React.ReactNode;
  className?: string;
}) {
  const url = PANTALLAS.find((p) => p.id === activa)!.url;
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-line bg-white text-left shadow-[0_40px_80px_-40px_rgba(30,20,80,0.35),0_12px_24px_-16px_rgba(11,12,13,0.2)] ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-line bg-surface/60 px-3 py-2.5">
        <span className="size-2 rounded-full bg-ink/10" />
        <span className="size-2 rounded-full bg-ink/10" />
        <span className="size-2 rounded-full bg-ink/10" />
        <span className="ml-2 truncate rounded bg-white px-2 py-0.5 font-mono text-[10px] text-ink-faint">
          {url}
        </span>
        <span className="ml-auto hidden rounded-full bg-lime/60 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-lime-strong sm:inline">
          Datos de ejemplo
        </span>
      </div>
      <div className="flex">
        <nav
          className="hidden w-44 shrink-0 flex-col gap-0.5 border-r border-line bg-surface/50 p-3 md:flex"
          aria-label="Menú de la app"
        >
          <span className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] text-ink-faint">
            <Icon n="inicio" /> Inicio
          </span>
          {PANTALLAS.map((p) => {
            const on = p.id === activa;
            const cls = `flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] transition ${on ? "bg-white font-medium text-ink shadow-sm ring-1 ring-line" : "text-ink-soft hover:bg-white/70"}`;
            return onNav ? (
              <button
                key={p.id}
                type="button"
                onClick={() => onNav(p.id)}
                className={cls}
                aria-current={on ? "page" : undefined}
              >
                <Icon
                  n={p.id}
                  className={`size-4 ${on ? "text-accent-strong" : ""}`}
                />{" "}
                {p.nombre}
              </button>
            ) : (
              <span key={p.id} className={cls}>
                <Icon
                  n={p.id}
                  className={`size-4 ${on ? "text-accent-strong" : ""}`}
                />{" "}
                {p.nombre}
              </span>
            );
          })}
          <div className="mt-auto rounded-xl border border-line bg-white p-3">
            <p className={mono}>Caja</p>
            <p className="mt-1 flex items-center gap-1.5 text-[12px] font-medium">
              <span className="size-1.5 rounded-full bg-lime-strong" /> Abierta
              desde 9:02
            </p>
          </div>
        </nav>
        <div className="min-w-0 flex-1">
          {onNav && (
            <div className="no-scrollbar flex gap-1 overflow-x-auto border-b border-line px-3 py-2 md:hidden">
              {PANTALLAS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onNav(p.id)}
                  className={`shrink-0 rounded-full px-3 py-1 text-[12px] ${p.id === activa ? "bg-ink text-white" : "text-ink-soft"}`}
                >
                  {p.nombre}
                </button>
              ))}
            </div>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}

export function PantallaApp({ p }: { p: Pantalla }) {
  if (p === "agenda") return <Agenda />;
  if (p === "cobro") return <Cobro />;
  if (p === "movimientos") return <Movimientos />;
  return <Analitica />;
}

/* ---------------------------------- Agenda ---------------------------------- */

type Cita = {
  pro: number;
  ini: number;
  dur: number;
  cliente: string;
  srv: string;
  linea?: boolean;
  nueva?: boolean;
};
const CITAS: Cita[] = [
  {
    pro: 0,
    ini: 10,
    dur: 1,
    cliente: "Andrés M.",
    srv: "Corte y barba",
    linea: true,
  },
  { pro: 0, ini: 12, dur: 0.5, cliente: "Jorge R.", srv: "Corte" },
  {
    pro: 0,
    ini: 15,
    dur: 1,
    cliente: "Diego P.",
    srv: "Corte y barba",
    linea: true,
  },
  { pro: 1, ini: 10.5, dur: 0.5, cliente: "Iván C.", srv: "Barba" },
  {
    pro: 1,
    ini: 13,
    dur: 1,
    cliente: "Mario L.",
    srv: "Corte y ceja",
    linea: true,
  },
  { pro: 1, ini: 17, dur: 0.5, cliente: "Raúl T.", srv: "Corte" },
  { pro: 2, ini: 11, dur: 1, cliente: "Óscar V.", srv: "Corte y barba" },
  { pro: 2, ini: 16, dur: 0.5, cliente: "Hugo S.", srv: "Corte", linea: true },
];
const H0 = 10;
const H1 = 19;
const ROW = 48;
const hora = (h: number) => `${Math.floor(h)}:${h % 1 ? "30" : "00"}`;

function Agenda() {
  const [citas, setCitas] = useState(CITAS);
  const [sel, setSel] = useState<Cita | null>(CITAS[0]);
  const agregar = (pro: number, ini: number) => {
    if (citas.some((c) => c.pro === pro && ini >= c.ini && ini < c.ini + c.dur))
      return;
    const c = {
      pro,
      ini,
      dur: 0.5,
      cliente: "Nuevo cliente",
      srv: "Corte",
      nueva: true,
    };
    setCitas([...citas, c]);
    setSel(c);
  };
  const slots = Array.from({ length: (H1 - H0) * 2 }, (_, i) => H0 + i / 2);
  return (
    <div className="p-4 sm:p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className={mono}>Citas y agenda</p>
          <p className="mt-1 text-xl font-semibold tracking-tight">
            Hoy, jueves
          </p>
        </div>
        <div className="flex gap-1 rounded-full border border-line p-0.5 text-[12px]">
          <span className="rounded-full bg-ink px-3 py-1 text-white">Día</span>
          <span className="px-3 py-1 text-ink-soft">Semana</span>
        </div>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_200px]">
        <div className="no-scrollbar overflow-x-auto rounded-xl border border-line">
          <div className="grid min-w-[420px] grid-cols-[44px_repeat(3,1fr)] border-b border-line bg-surface/60 text-[12px] font-medium">
            <span />
            {PROS.map((p) => (
              <span key={p} className="border-l border-line px-2 py-2">
                {p}
              </span>
            ))}
          </div>
          <div className="relative grid min-w-[420px] grid-cols-[44px_repeat(3,1fr)]">
            <div>
              {slots.map((s) => (
                <div
                  key={s}
                  style={{ height: ROW / 2 }}
                  className="pr-1.5 text-right font-mono text-[9px] text-ink-faint"
                >
                  {s % 1 ? "" : hora(s)}
                </div>
              ))}
            </div>
            {PROS.map((_, pro) => (
              <div key={pro} className="relative border-l border-line">
                {slots.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-label={`Agendar con ${PROS[pro]} a las ${hora(s)}`}
                    onClick={() => agregar(pro, s)}
                    style={{ height: ROW / 2 }}
                    className={`block w-full ${s % 1 ? "" : "border-t border-line/70"} hover:bg-accent-soft`}
                  />
                ))}
                {citas
                  .filter((c) => c.pro === pro)
                  .map((c) => (
                    <button
                      key={`${c.pro}-${c.ini}`}
                      type="button"
                      onClick={() => setSel(c)}
                      style={{
                        top: (c.ini - H0) * ROW + 2,
                        height: c.dur * ROW - 4,
                      }}
                      className={`absolute inset-x-1 overflow-hidden rounded-md px-1.5 py-1 text-left text-[10.5px] leading-tight transition ${
                        c.nueva
                          ? "animate-[slide-in_.4s_ease] bg-accent text-white"
                          : sel === c
                            ? "bg-ink text-white"
                            : "bg-accent-soft text-ink ring-1 ring-accent/20"
                      }`}
                    >
                      <span className="block truncate font-medium">
                        {c.cliente}
                      </span>
                      {c.dur >= 1 && (
                        <span className="block truncate opacity-70">
                          {c.srv}
                        </span>
                      )}
                    </button>
                  ))}
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <div className="rounded-xl border border-line p-3">
            <p className={mono}>Cita</p>
            {sel ? (
              <>
                <p className="mt-2 font-medium">{sel.cliente}</p>
                <p className="text-[12px] text-ink-soft">
                  {sel.srv} con {PROS[sel.pro]}, {hora(sel.ini)}
                </p>
                <p className="mt-2 inline-flex rounded-full bg-surface px-2 py-0.5 text-[11px] text-ink-soft">
                  {sel.nueva
                    ? "Agendada en recepción"
                    : sel.linea
                      ? "Reservó en línea"
                      : "Agendada en recepción"}
                </p>
                <div className="mt-3 rounded-lg bg-surface p-2 text-[11px] text-ink-soft">
                  Aviso por WhatsApp listo para enviar con un toque.
                </div>
              </>
            ) : (
              <p className="mt-2 text-[12px] text-ink-soft">
                Toca una cita o un espacio libre.
              </p>
            )}
          </div>
          <div className="rounded-xl border border-line p-3">
            <p className={mono}>Tu página de reservas</p>
            <p className="mt-2 truncate font-mono text-[11px] text-accent-strong">
              gestally.com/r/tu-negocio
            </p>
            <p className="mt-1 text-[11px] text-ink-soft">
              Tus clientes reservan sin crear cuenta.
            </p>
          </div>
        </div>
      </div>
      <p className="mt-3 text-[11px] text-ink-faint">
        Toca un espacio libre para agendar.
      </p>
    </div>
  );
}

/* ---------------------------------- Cobro ---------------------------------- */

const SERVICIOS = [
  { n: "Corte", p: 250 },
  { n: "Corte y barba", p: 350 },
  { n: "Barba", p: 150 },
  { n: "Ceja", p: 80 },
  { n: "Pomada", p: 220, prod: true },
  { n: "Cera", p: 180, prod: true },
];
const METODOS = ["Efectivo", "Tarjeta", "Transferencia", "QR", "Dividido"];

function Cobro() {
  const [pro, setPro] = useState(0);
  const [cart, setCart] = useState<Record<string, number>>({
    "Corte y barba": 1,
  });
  const [met, setMet] = useState("Efectivo");
  const [listo, setListo] = useState<number | null>(null);
  const total = SERVICIOS.reduce((s, x) => s + (cart[x.n] ?? 0) * x.p, 0);
  const add = (n: string, d: number) => {
    setListo(null);
    setCart((c) => {
      const v = Math.max(0, (c[n] ?? 0) + d);
      const o = { ...c, [n]: v };
      if (!v) delete o[n];
      return o;
    });
  };
  return (
    <div className="grid lg:grid-cols-[1fr_250px]">
      <div className="p-4 sm:p-5">
        <p className={mono}>Cobrar</p>
        <p className="mt-3 text-[12px] font-medium">¿Quién atiende?</p>
        <div className="mt-2 flex gap-2">
          {PROS.map((p, i) => (
            <button
              key={p}
              type="button"
              onClick={() => setPro(i)}
              className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12px] ${pro === i ? "border-ink bg-ink text-white" : "border-line text-ink-soft"}`}
            >
              <span
                className={`grid size-5 place-items-center rounded-full text-[10px] ${pro === i ? "bg-white/20" : "bg-surface"}`}
              >
                {p[0]}
              </span>
              {p}
            </button>
          ))}
        </div>
        <p className="mt-4 text-[12px] font-medium">¿Qué se hizo?</p>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {SERVICIOS.map((s) => {
            const q = cart[s.n] ?? 0;
            return (
              <button
                key={s.n}
                type="button"
                onClick={() => add(s.n, 1)}
                className={`relative rounded-xl border p-3 text-left transition ${q ? "border-accent bg-accent-soft" : "border-line hover:border-line-strong"}`}
              >
                <span className="block text-[13px] font-medium">{s.n}</span>
                <span className="font-mono text-[11px] text-ink-soft">
                  {money(s.p)} {s.prod ? "producto" : ""}
                </span>
                {q > 0 && (
                  <span className="absolute right-2 top-2 grid size-5 place-items-center rounded-full bg-accent-strong font-mono text-[10px] text-white">
                    {q}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
      <div className="border-t border-line bg-surface/50 p-4 sm:p-5 lg:border-l lg:border-t-0">
        <p className={mono}>Esta venta</p>
        <ul className="mt-3 space-y-2 text-[13px]">
          {Object.entries(cart).map(([n, q]) => (
            <li key={n} className="flex items-center justify-between gap-2">
              <span className="min-w-0 truncate">
                {q} × {n}
              </span>
              <span className="flex items-center gap-2">
                <span className="font-mono text-[12px]">
                  {money(q * SERVICIOS.find((s) => s.n === n)!.p)}
                </span>
                <button
                  type="button"
                  onClick={() => add(n, -1)}
                  aria-label={`Quitar ${n}`}
                  className="grid size-5 place-items-center rounded-full border border-line text-ink-soft"
                >
                  −
                </button>
              </span>
            </li>
          ))}
          {!total && <li className="text-ink-faint">Toca un servicio.</li>}
        </ul>
        <p className="mt-4 text-[12px] font-medium">¿Cómo pagó?</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {METODOS.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMet(m);
                setListo(null);
              }}
              className={`rounded-full border px-2.5 py-1 text-[11px] ${met === m ? "border-ink bg-ink text-white" : "border-line bg-white text-ink-soft"}`}
            >
              {m}
            </button>
          ))}
        </div>
        {met === "QR" && total > 0 && (
          <div className="mt-3 flex items-center gap-3 rounded-lg border border-line bg-white p-2">
            <svg
              viewBox="0 0 7 7"
              className="size-12 shrink-0"
              aria-hidden="true"
            >
              {[0, 1, 2, 3, 4, 5, 6].flatMap((x) =>
                [0, 1, 2, 3, 4, 5, 6].map((y) =>
                  (x * 3 + y * 5 + x * y) % 3 === 0 ||
                  (x < 2 && y < 2) ||
                  (x > 4 && y < 2) ||
                  (x < 2 && y > 4) ? (
                    <rect key={`${x}${y}`} x={x} y={y} width="1" height="1" />
                  ) : null,
                ),
              )}
            </svg>
            <span className="text-[11px] text-ink-soft">
              El cliente escanea y paga con su tarjeta.
            </span>
          </div>
        )}
        <div className="mt-4 flex items-end justify-between border-t border-line pt-3">
          <span className="text-[12px] text-ink-soft">Total</span>
          <span className="text-2xl font-semibold tracking-tight">
            {money(total)}
          </span>
        </div>
        <button
          type="button"
          disabled={!total}
          onClick={() => setListo(total)}
          className="mt-3 w-full rounded-xl bg-ink py-2.5 text-[13px] font-medium text-white disabled:opacity-30"
        >
          {listo ? "Cobrado" : `Cobrar ${money(total)}`}
        </button>
        {listo && (
          <p className="mt-2 animate-[toast_.3s_ease] rounded-lg bg-lime/50 px-2 py-1.5 text-[11px] text-lime-strong">
            Venta CRB-001202 de {PROS[pro]} con{" "}
            {met === "QR" ? "QR" : met.toLowerCase()}. Ya está en Movimientos.
          </p>
        )}
      </div>
    </div>
  );
}

/* ------------------------------- Movimientos ------------------------------- */

type Mov = {
  h: string;
  tipo:
    | "Venta"
    | "Corte"
    | "Pago al equipo"
    | "Gasto de caja"
    | "Egreso"
    | "Propina";
  t: string;
  s: string;
  m: number;
  det: [string, string][];
  cancelada?: boolean;
};
const DIAS: { d: string; total: number; items: Mov[] }[] = [
  {
    d: "Hoy",
    total: 7770,
    items: [
      {
        h: "18:40",
        tipo: "Venta",
        t: "Corte y barba",
        s: "Luis, tarjeta",
        m: 350,
        det: [
          ["Folio", "CRB-001201"],
          ["Cliente", "Diego P."],
          ["Comisión", "Luis 40%"],
        ],
      },
      {
        h: "17:15",
        tipo: "Gasto de caja",
        t: "Garrafones de agua",
        s: "Pagado con efectivo de la caja",
        m: -180,
        det: [
          ["Registró", "Beto"],
          ["Comprobante", "foto-ticket.jpg"],
        ],
      },
      {
        h: "16:20",
        tipo: "Venta",
        t: "Corte",
        s: "Sam, efectivo",
        m: 250,
        det: [
          ["Folio", "CRB-001200"],
          ["Cliente", "Hugo S."],
        ],
      },
      {
        h: "14:05",
        tipo: "Propina",
        t: "Propina para Beto",
        s: "Por transferencia",
        m: 50,
        det: [["Venta", "CRB-001198"]],
      },
      {
        h: "13:30",
        tipo: "Venta",
        t: "Corte y ceja",
        s: "Beto, transferencia",
        m: 330,
        det: [
          ["Folio", "CRB-001198"],
          ["Cliente", "Mario L."],
        ],
        cancelada: false,
      },
      {
        h: "12:10",
        tipo: "Venta",
        t: "Pomada",
        s: "Luis, efectivo",
        m: 220,
        cancelada: true,
        det: [
          ["Folio", "CRB-001197"],
          ["Cancelada", "Se cobró dos veces"],
        ],
      },
    ],
  },
  {
    d: "Ayer",
    total: 6940,
    items: [
      {
        h: "21:05",
        tipo: "Corte",
        t: "Corte de caja C-000012",
        s: "Cuadró exacto",
        m: 4988,
        det: [
          ["Luis", "comisión $1,560"],
          ["Beto", "comisión $917, por transferencia"],
          ["Sam", "sueldo y 10%, $125"],
          ["Le queda al negocio", "$4,988"],
        ],
      },
      {
        h: "21:00",
        tipo: "Pago al equipo",
        t: "Pago a Luis",
        s: "Comisión, de la caja",
        m: -1560,
        det: [["Corte", "C-000012"]],
      },
      {
        h: "11:20",
        tipo: "Egreso",
        t: "Renta del local",
        s: "Transferencia",
        m: -6500,
        det: [
          ["Categoría", "Renta"],
          ["Comprobante", "recibo-renta.pdf"],
        ],
      },
    ],
  },
];
const FILTROS = ["Todo", "Ventas", "Cortes", "Equipo", "Gastos"] as const;
const enFiltro = (f: (typeof FILTROS)[number], t: Mov["tipo"]) =>
  f === "Todo" ||
  (f === "Ventas" && t === "Venta") ||
  (f === "Cortes" && t === "Corte") ||
  (f === "Equipo" && (t === "Pago al equipo" || t === "Propina")) ||
  (f === "Gastos" && (t === "Gasto de caja" || t === "Egreso"));
const TONO: Record<Mov["tipo"], string> = {
  Venta: "bg-accent",
  Corte: "bg-ink",
  "Pago al equipo": "bg-sky-500",
  Propina: "bg-sky-500",
  "Gasto de caja": "bg-amber-500",
  Egreso: "bg-amber-500",
};

function Movimientos() {
  const [f, setF] = useState<(typeof FILTROS)[number]>("Todo");
  const [open, setOpen] = useState<string | null>("Hoy-17:15");
  return (
    <div className="p-4 sm:p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className={mono}>Historial de movimientos</p>
          <p className="mt-1 text-xl font-semibold tracking-tight">
            Todo lo que entra y sale
          </p>
        </div>
        <span className="rounded-full border border-line px-3 py-1 text-[12px] text-ink-soft">
          Filtrar por fecha
        </span>
      </div>
      <div className="no-scrollbar mt-4 flex gap-1.5 overflow-x-auto">
        {FILTROS.map((x) => (
          <button
            key={x}
            type="button"
            onClick={() => setF(x)}
            className={`shrink-0 rounded-full border px-3 py-1 text-[12px] ${f === x ? "border-ink bg-ink text-white" : "border-line text-ink-soft"}`}
          >
            {x}
          </button>
        ))}
      </div>
      <div className="mt-4 overflow-hidden rounded-xl border border-line">
        {DIAS.map((d) => {
          const items = d.items.filter((m) => enFiltro(f, m.tipo));
          if (!items.length) return null;
          return (
            <div key={d.d}>
              <div className="flex justify-between border-b border-line bg-surface/70 px-3 py-1.5 text-[11px] font-medium">
                <span>{d.d}</span>
                <span className="font-mono">{money(d.total)}</span>
              </div>
              {items.map((m) => {
                const k = `${d.d}-${m.h}`;
                const on = open === k;
                return (
                  <div key={k} className="border-b border-line last:border-0">
                    <button
                      type="button"
                      onClick={() => setOpen(on ? null : k)}
                      aria-expanded={on}
                      className={`grid w-full grid-cols-[38px_1fr_auto] items-center gap-2 px-3 py-2 text-left text-[12.5px] hover:bg-surface/50 sm:grid-cols-[42px_120px_1fr_auto] ${m.cancelada ? "opacity-45" : ""}`}
                    >
                      <span className="font-mono text-[11px] text-ink-faint">
                        {m.h}
                      </span>
                      <span className="hidden items-center gap-1.5 text-[11px] text-ink-soft sm:flex">
                        <i
                          className={`size-1.5 rounded-full ${TONO[m.tipo]}`}
                        />
                        {m.cancelada ? "Cancelada" : m.tipo}
                      </span>
                      <span className="min-w-0">
                        <span
                          className={`block truncate font-medium ${m.cancelada ? "line-through" : ""}`}
                        >
                          {m.t}
                        </span>
                        <span className="block truncate text-[11px] text-ink-faint">
                          {m.s}
                        </span>
                      </span>
                      <span
                        className={`font-mono text-[12px] ${m.m < 0 ? "text-amber-700" : ""}`}
                      >
                        {m.cancelada
                          ? money(m.m)
                          : `${m.m < 0 ? "−" : "+"}${money(m.m)}`}
                      </span>
                    </button>
                    {on && (
                      <div className="grid gap-2 bg-surface/40 px-3 py-2.5 text-[11.5px] sm:grid-cols-2 sm:pl-[60px]">
                        {m.det.map(([a, b]) => (
                          <span key={a}>
                            <span className="block text-[10px] text-ink-faint">
                              {a}
                            </span>
                            {b}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-[11px] text-ink-faint">
        Nada se borra: lo cancelado queda con su motivo.
      </p>
    </div>
  );
}

/* -------------------------------- Analítica -------------------------------- */

const PERIODOS = {
  Semana: {
    v: 41200,
    n: 9800,
    c: 112,
    t: 368,
    bars: [42, 55, 48, 61, 70, 92, 64],
    lab: ["L", "M", "M", "J", "V", "S", "D"],
  },
  Mes: {
    v: 176400,
    n: 41300,
    c: 486,
    t: 363,
    bars: [58, 66, 61, 80],
    lab: ["S1", "S2", "S3", "S4"],
  },
  Año: {
    v: 1980000,
    n: 452000,
    c: 5430,
    t: 365,
    bars: [52, 55, 60, 58, 63, 66, 70, 68, 72, 77, 80, 95],
    lab: ["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
  },
};
const TABS = ["Resumen", "Ventas", "Equipo", "Gastos", "Cortes", "Finanzas"];
const EQUIPO = [
  { n: "Luis", v: 0.41, s: 48 },
  { n: "Beto", v: 0.33, s: 39 },
  { n: "Sam", v: 0.26, s: 25 },
];

function Analitica() {
  const [per, setPer] = useState<keyof typeof PERIODOS>("Semana");
  const [tab, setTab] = useState("Resumen");
  const d = PERIODOS[per];
  const max = Math.max(...d.bars);
  return (
    <div className="p-4 sm:p-5">
      <div className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto border-b border-line pb-2">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`shrink-0 rounded-md px-2.5 py-1 text-[12px] ${tab === t ? "bg-accent-soft font-medium text-accent-strong" : "text-ink-soft"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xl font-semibold tracking-tight">
          {tab === "Equipo"
            ? "Cómo va tu equipo"
            : tab === "Finanzas"
              ? "Lo que de verdad queda"
              : "Cómo va el negocio"}
        </p>
        <div className="flex gap-1 rounded-full border border-line p-0.5 text-[12px]">
          {(Object.keys(PERIODOS) as (keyof typeof PERIODOS)[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPer(p)}
              className={`rounded-full px-3 py-1 ${per === p ? "bg-ink text-white" : "text-ink-soft"}`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      {tab === "Equipo" ? (
        <div className="mt-4 space-y-3">
          {EQUIPO.map((e) => (
            <div key={e.n} className="rounded-xl border border-line p-3">
              <div className="flex justify-between text-[13px]">
                <span className="font-medium">{e.n}</span>
                <span className="font-mono">
                  {money(Math.round(d.v * e.v))}
                </span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-surface">
                <div
                  className="h-2 rounded-full bg-accent transition-all duration-500"
                  style={{ width: `${e.v * 100 * 2.2}%` }}
                />
              </div>
              <p className="mt-1.5 text-[11px] text-ink-faint">
                {Math.round((e.s * d.c) / 112)} servicios
              </p>
            </div>
          ))}
        </div>
      ) : tab === "Finanzas" ? (
        <div className="mt-4 grid gap-2 text-[13px]">
          {[
            ["Vendido", d.v, ""],
            ["Comisiones y sueldos", -Math.round(d.v * 0.38), "text-ink-soft"],
            ["Gastos", -Math.round(d.v * 0.62 - d.n), "text-ink-soft"],
            ["Le queda al negocio", d.n, "font-semibold"],
          ].map(([a, b, c]) => (
            <div
              key={a as string}
              className={`flex justify-between rounded-xl border border-line px-3 py-2.5 ${c}`}
            >
              <span>{a}</span>
              <span className="font-mono">
                {(b as number) < 0 ? "−" : ""}
                {money(b as number)}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              ["Vendido", money(d.v), false],
              ["Le queda", money(d.n), true],
              ["Servicios", d.c.toLocaleString("es-MX"), false],
              ["Ticket promedio", money(d.t), false],
            ].map(([a, b, dark]) => (
              <div
                key={a as string}
                className={`rounded-xl p-3 ${dark ? "bg-ink text-white" : "border border-line"}`}
              >
                <p
                  className={`text-[11px] ${dark ? "text-white/60" : "text-ink-soft"}`}
                >
                  {a}
                </p>
                <p className="mt-1 text-lg font-semibold tracking-tight">{b}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl border border-line p-3">
            <div className="flex h-32 items-end gap-1.5">
              {d.bars.map((b, i) => (
                <div
                  key={i}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-1"
                >
                  <div
                    className={`w-full rounded-t-md transition-all duration-500 ${b === max ? "bg-accent" : "bg-accent/25"}`}
                    style={{ height: `${(b / max) * 100}%` }}
                  />
                  <span className="font-mono text-[9px] text-ink-faint">
                    {d.lab[i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
