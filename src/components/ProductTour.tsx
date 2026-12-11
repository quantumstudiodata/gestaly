"use client";

import { useMemo, useState } from "react";
import { mxn } from "@/lib/site";
import { AnimatedNumber } from "./ui";

// Recorrido interactivo del producto. Nombres, servicios, precios y cifras son de ejemplo.

const chip = (active: boolean, disabled = false) =>
  `rounded-xl border px-3 py-2 text-sm transition-all duration-150 ${
    disabled
      ? "cursor-not-allowed border-line bg-surface text-ink-faint line-through"
      : active
        ? "border-ink bg-ink text-white shadow-[0_6px_16px_-8px_rgba(11,12,13,0.6)]"
        : "border-line-strong bg-white text-ink-soft hover:border-ink/40 hover:text-ink"
  }`;

const label = "font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint";

/* ---------- Reservas ---------- */

const services = [
  { id: "corte", name: "Corte", min: 30, price: 180 },
  { id: "combo", name: "Corte y barba", min: 45, price: 250 },
  { id: "barba", name: "Barba", min: 20, price: 120 },
];
const pros = ["Luis", "Beto"];
const allSlots = ["10:00", "10:45", "11:30", "12:15", "13:00", "16:00", "16:45", "17:30"];
type Appt = { time: string; name: string; service: string; pro: string; fresh?: boolean };
const initialAgenda: Appt[] = [
  { time: "10:00", name: "Diego R.", service: "Corte y barba", pro: "Luis" },
  { time: "11:30", name: "Kevin S.", service: "Corte", pro: "Beto" },
  { time: "13:00", name: "Mario P.", service: "Barba", pro: "Luis" },
  { time: "16:45", name: "Jorge L.", service: "Corte", pro: "Beto" },
];

function StepDot({ n, text, done }: { n: number; text: string; done: boolean }) {
  return (
    <p className="flex items-center gap-2 text-xs font-medium text-ink-soft">
      <span
        className={`grid size-5 place-items-center rounded-full font-mono text-[10px] transition-colors ${
          done ? "bg-accent text-white" : "border border-line-strong"
        }`}
      >
        {done ? "✓" : n}
      </span>
      {text}
    </p>
  );
}

function Reservas() {
  const [service, setService] = useState<string | null>(null);
  const [pro, setPro] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [agenda, setAgenda] = useState<Appt[]>(initialAgenda);
  const [booked, setBooked] = useState<Appt | null>(null);

  const taken = useMemo(() => new Set(agenda.filter((a) => !pro || a.pro === pro).map((a) => a.time)), [agenda, pro]);
  const svc = services.find((s) => s.id === service);
  const ready = svc && pro && slot;

  const book = () => {
    if (!svc || !pro || !slot) return;
    const appt: Appt = { time: slot, name: "Tú", service: svc.name, pro, fresh: true };
    setAgenda((a) => [...a.map((x) => ({ ...x, fresh: false })), appt].sort((x, y) => x.time.localeCompare(y.time)));
    setBooked(appt);
  };
  const reset = () => {
    setService(null);
    setPro(null);
    setSlot(null);
    setBooked(null);
    setAgenda(initialAgenda);
  };

  return (
    <div className="grid md:grid-cols-[1.1fr_1fr]">
      <div className="border-b border-line p-5 sm:p-6 md:border-b-0 md:border-r">
        <p className={label}>Lo que ve tu cliente</p>
        <h3 className="mt-1 text-lg font-semibold">Reserva tu cita</h3>
        <div className="mt-5 space-y-5">
          <div>
            <StepDot n={1} text="Servicio" done={!!service} />
            <div className="mt-2 grid grid-cols-3 gap-2">
              {services.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  disabled={!!booked}
                  onClick={() => setService(s.id)}
                  className={chip(service === s.id)}
                >
                  <span className="block font-medium">{s.name}</span>
                  <span className="block font-mono text-[11px] opacity-60">
                    {s.min} min, {mxn(s.price)}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <StepDot n={2} text="Profesional" done={!!pro} />
            <div className="mt-2 flex gap-2">
              {pros.map((p) => (
                <button
                  key={p}
                  type="button"
                  disabled={!!booked}
                  onClick={() => {
                    setPro(p);
                    setSlot(null);
                  }}
                  className={`${chip(pro === p)} flex items-center gap-2`}
                >
                  <span className="grid size-6 place-items-center rounded-full bg-current/10 text-[11px] font-semibold">
                    {p[0]}
                  </span>
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div>
            <StepDot n={3} text="Horario de hoy" done={!!slot} />
            <div className="mt-2 grid grid-cols-4 gap-2">
              {allSlots.map((t) => {
                const isTaken = taken.has(t) && !(booked && booked.time === t);
                return (
                  <button
                    key={t}
                    type="button"
                    disabled={!pro || isTaken || !!booked}
                    onClick={() => setSlot(t)}
                    className={`${chip(slot === t, isTaken)} font-mono tabular-nums ${!pro && !isTaken ? "opacity-40" : ""}`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>
          {booked ? (
            <button
              type="button"
              onClick={reset}
              className="w-full rounded-xl border border-line-strong py-3 text-sm font-medium transition-colors hover:bg-surface"
            >
              Probar otra vez
            </button>
          ) : (
            <button
              type="button"
              onClick={book}
              disabled={!ready}
              className="w-full rounded-xl bg-ink py-3 text-sm font-semibold text-white transition-all duration-200 enabled:hover:bg-black disabled:bg-surface disabled:text-ink-faint"
            >
              {ready ? `Reservar ${svc.name.toLowerCase()} a las ${slot}` : "Elige servicio, profesional y hora"}
            </button>
          )}
          <p className="text-center text-xs text-ink-faint">Sin crear cuenta. Solo nombre y teléfono.</p>
        </div>
      </div>

      <div className="bg-surface/60 p-5 sm:p-6">
        <div className="flex items-end justify-between">
          <div>
            <p className={label}>Lo que ves tú</p>
            <h3 className="mt-1 text-lg font-semibold">Agenda de hoy</h3>
          </div>
          <p className="font-mono text-xs text-ink-soft">
            <span className="text-ink">{agenda.length}</span> citas
          </p>
        </div>
        <ul className="mt-5 space-y-2" aria-live="polite">
          {agenda.map((a) => (
            <li
              key={a.time + a.pro + a.name}
              className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 ${
                a.fresh ? "animate-slide-in border-accent bg-accent-soft" : "border-line bg-white"
              }`}
            >
              <span className="w-11 font-mono text-xs tabular-nums text-ink-soft">{a.time}</span>
              <span
                className={`h-7 w-0.5 rounded-full ${a.pro === "Luis" ? "bg-accent" : "bg-ink/30"}`}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{a.name}</p>
                <p className="truncate text-xs text-ink-faint">
                  {a.service} con {a.pro}
                </p>
              </div>
              {a.fresh ? (
                <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                  NUEVA
                </span>
              ) : (
                <span className="font-mono text-[10px] text-ink-faint">OK</span>
              )}
            </li>
          ))}
        </ul>
        {booked && (
          <div className="mt-4 animate-toast rounded-xl border border-line bg-white p-3 text-sm shadow-[0_12px_30px_-12px_rgba(11,12,13,0.25)]">
            <p className="flex items-center gap-2 font-medium">
              <span className="grid size-5 place-items-center rounded-full bg-lime text-[11px] text-black">✓</span>
              Recordatorio programado
            </p>
            <p className="mt-1 text-xs text-ink-soft">
              Tu cliente recibirá un aviso antes de su cita de las {booked.time}. Tú no escribiste ningún mensaje.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Cobro ---------- */

const catalog = [
  { id: "corte", name: "Corte", price: 180, kind: "Servicio" },
  { id: "combo", name: "Corte y barba", price: 250, kind: "Servicio" },
  { id: "barba", name: "Barba", price: 120, kind: "Servicio" },
  { id: "cera", name: "Cera para cabello", price: 160, kind: "Producto" },
  { id: "aceite", name: "Aceite para barba", price: 190, kind: "Producto" },
];
const methods = ["Efectivo", "Tarjeta", "Transferencia"];

function Cobro() {
  const [cart, setCart] = useState<string[]>(["combo"]);
  const [method, setMethod] = useState("Tarjeta");
  const [sales, setSales] = useState<{ total: number; method: string; items: number }[]>([
    { total: 180, method: "Efectivo", items: 1 },
    { total: 410, method: "Tarjeta", items: 2 },
    { total: 250, method: "Transferencia", items: 1 },
  ]);
  const [paid, setPaid] = useState<number | null>(null);

  const total = cart.reduce((s, id) => s + (catalog.find((c) => c.id === id)?.price ?? 0), 0);
  const day = sales.reduce((s, x) => s + x.total, 0);
  const byMethod = methods.map((m) => ({ m, v: sales.filter((s) => s.method === m).reduce((a, b) => a + b.total, 0) }));

  const toggle = (id: string) => {
    setPaid(null);
    setCart((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  };
  const charge = () => {
    if (!total) return;
    setSales((s) => [...s, { total, method, items: cart.length }]);
    setPaid(total);
    setCart([]);
  };

  return (
    <div className="grid md:grid-cols-[1.1fr_1fr]">
      <div className="border-b border-line p-5 sm:p-6 md:border-b-0 md:border-r">
        <p className={label}>Caja</p>
        <h3 className="mt-1 text-lg font-semibold">Cobrar a Diego R.</h3>
        <ul className="mt-5 space-y-2">
          {catalog.map((c) => {
            const on = cart.includes(c.id);
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => toggle(c.id)}
                  aria-pressed={on}
                  className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm transition-all ${
                    on ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink/30"
                  }`}
                >
                  <span
                    className={`grid size-5 place-items-center rounded-md border text-[11px] ${
                      on ? "border-white bg-white text-ink" : "border-line-strong"
                    }`}
                  >
                    {on ? "✓" : ""}
                  </span>
                  <span className="flex-1 font-medium">{c.name}</span>
                  <span className={`font-mono text-[10px] uppercase ${on ? "text-white/60" : "text-ink-faint"}`}>
                    {c.kind}
                  </span>
                  <span className="w-14 text-right font-mono tabular-nums">{mxn(c.price)}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="mt-5 flex gap-2">
          {methods.map((m) => (
            <button key={m} type="button" onClick={() => setMethod(m)} className={`${chip(method === m)} flex-1`}>
              {m}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={charge}
          disabled={!total}
          className="mt-4 flex w-full items-center justify-between rounded-xl bg-ink px-4 py-3 text-sm font-semibold text-white transition-all enabled:hover:bg-black disabled:bg-surface disabled:text-ink-faint"
        >
          <span>{total ? `Cobrar con ${method.toLowerCase()}` : "Agrega algo para cobrar"}</span>
          <span className="font-mono tabular-nums">{mxn(total)}</span>
        </button>
      </div>

      <div className="bg-surface/60 p-5 sm:p-6">
        <p className={label}>Ventas de hoy</p>
        <h3 className="mt-1 text-lg font-semibold">Por forma de pago</h3>
        <p className="mt-4 text-4xl font-semibold tracking-tight">
          <AnimatedNumber value={day} format={mxn} />
        </p>
        <p className="mt-1 text-xs text-ink-soft">{sales.length} ventas</p>
        <ul className="mt-5 space-y-3">
          {byMethod.map(({ m, v }) => (
            <li key={m}>
              <div className="flex justify-between text-sm">
                <span className="text-ink-soft">{m}</span>
                <span className="font-mono tabular-nums">{mxn(v)}</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-ink/[0.06]">
                <div
                  className="h-full rounded-full bg-accent transition-[width] duration-500"
                  style={{ width: `${day ? (v / day) * 100 : 0}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
        {paid !== null && (
          <div className="mt-5 animate-toast rounded-xl border border-line bg-white p-3 text-sm shadow-[0_12px_30px_-12px_rgba(11,12,13,0.25)]">
            <p className="flex items-center gap-2 font-medium">
              <span className="grid size-5 place-items-center rounded-full bg-lime text-[11px] text-black">✓</span>
              Cobro registrado por {mxn(paid)}
            </p>
            <p className="mt-1 text-xs text-ink-soft">
              Con folio, en el turno de la caja y en la comisión de quien atendió.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Corte de caja ---------- */

const ventasTurno = [
  { m: "Efectivo", v: 2340 },
  { m: "Tarjeta", v: 4180 },
  { m: "Transferencia", v: 1250 },
];
const reparto = [
  { quien: "Luis", esquema: "40% de comisión", vendio: 3900, toca: 1560 },
  { quien: "Beto", esquema: "35%, por transferencia", vendio: 2620, toca: 917 },
  { quien: "Sam", esquema: "Sueldo más 10%", vendio: 1250, toca: 125 },
];
const FONDO = 500;
const GASTOS = 180;

function Corte() {
  const [paso, setPaso] = useState(0);
  const [contado, setContado] = useState("");
  const efectivoVentas = ventasTurno[0].v;
  const pagosEfectivo = 1560 + 125; // comisiones que se pagan de la caja
  const debia = FONDO + efectivoVentas - GASTOS - pagosEfectivo;
  const n = Number(contado.replace(/[^0-9]/g, ""));
  const dif = contado ? n - debia : null;
  const negocio = ventasTurno.reduce((a, b) => a + b.v, 0) - reparto.reduce((a, b) => a + b.toca, 0) - GASTOS;
  const pasos = ["Repartir", "Contar", "Cerrar"];

  return (
    <div className="p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className={label}>Corte de caja C-000013</p>
          <h3 className="mt-1 text-lg font-semibold">Cierra el día en 3 pasos</h3>
        </div>
        <ol className="flex gap-1 rounded-full border border-line bg-surface p-1 text-xs">
          {pasos.map((x, i) => (
            <li key={x}>
              <button
                type="button"
                onClick={() => i <= paso && setPaso(i)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium transition-colors ${
                  paso === i ? "bg-ink text-white" : i < paso ? "text-ink" : "text-ink-faint"
                }`}
              >
                <span className="font-mono">{i + 1}</span> {x}
              </button>
            </li>
          ))}
        </ol>
      </div>

      {paso === 0 && (
        <div key="p0" className="mt-5 grid animate-toast gap-3 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-white p-4">
            <p className="text-xs text-ink-soft">Lo que se vendió</p>
            <ul className="mt-3 divide-y divide-line text-sm">
              {ventasTurno.map((x) => (
                <li key={x.m} className="flex justify-between py-2">
                  <span className="text-ink-soft">{x.m}</span>
                  <span className="font-mono tabular-nums">{mxn(x.v)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-white p-4">
            <p className="text-xs text-ink-soft">A quién le toca</p>
            <ul className="mt-3 divide-y divide-line text-sm">
              {reparto.map((r) => (
                <li key={r.quien} className="flex items-center justify-between py-2">
                  <span>
                    <span className="font-medium">{r.quien}</span>
                    <span className="block text-xs text-ink-faint">{r.esquema}</span>
                  </span>
                  <span className="font-mono tabular-nums">{mxn(r.toca)}</span>
                </li>
              ))}
              <li className="flex items-center justify-between py-2">
                <span className="font-medium">Negocio</span>
                <span className="font-mono font-semibold tabular-nums text-accent-strong">{mxn(negocio)}</span>
              </li>
            </ul>
          </div>
          <button
            type="button"
            onClick={() => setPaso(1)}
            className="rounded-xl bg-ink py-3 text-sm font-semibold text-white transition-colors hover:bg-black md:col-span-2"
          >
            Siguiente: contar el efectivo
          </button>
        </div>
      )}

      {paso === 1 && (
        <div key="p1" className="mt-5 grid animate-toast gap-3 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-white p-4 text-sm">
            <p className="text-xs text-ink-soft">Cómo se llega a lo que debe haber</p>
            <ul className="mt-3 space-y-2">
              <li className="flex justify-between">
                <span className="text-ink-soft">Fondo con el que abrió</span>
                <span className="font-mono">{mxn(FONDO)}</span>
              </li>
              <li className="flex justify-between">
                <span className="text-ink-soft">Más ventas en efectivo</span>
                <span className="font-mono">{mxn(efectivoVentas)}</span>
              </li>
              <li className="flex justify-between">
                <span className="text-ink-soft">Menos los gastos</span>
                <span className="font-mono">{mxn(GASTOS)}</span>
              </li>
              <li className="flex justify-between">
                <span className="text-ink-soft">Menos pagos al equipo</span>
                <span className="font-mono">{mxn(pagosEfectivo)}</span>
              </li>
              <li className="flex justify-between border-t border-line pt-2 font-semibold">
                <span>Debe haber</span>
                <span className="font-mono">{mxn(debia)}</span>
              </li>
            </ul>
          </div>
          <div className="flex flex-col rounded-2xl border border-line bg-white p-4">
            <label htmlFor="contado" className="text-xs text-ink-soft">
              ¿Cuánto efectivo contaste?
            </label>
            <div className="mt-2 flex items-center rounded-xl border border-line-strong px-3 focus-within:border-accent">
              <span className="text-ink-faint">$</span>
              <input
                id="contado"
                inputMode="numeric"
                value={contado}
                onChange={(e) => setContado(e.target.value)}
                placeholder="Escribe una cantidad, por ejemplo 875"
                className="w-full bg-transparent px-2 py-2.5 font-mono text-lg outline-none focus-visible:outline-none placeholder:font-sans placeholder:text-sm placeholder:text-ink-faint"
              />
            </div>
            <div className="mt-3 flex gap-2">
              {[debia, debia - 50, debia + 20].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setContado(String(v))}
                  className={`${chip(n === v && !!contado)} flex-1 font-mono text-xs`}
                >
                  {mxn(v)}
                </button>
              ))}
            </div>
            <div className="mt-auto pt-4">
              {dif === null ? (
                <p className="text-sm text-ink-faint">Escribe lo que contaste y te decimos si cuadra.</p>
              ) : dif === 0 ? (
                <p className="rounded-xl bg-accent-soft px-3 py-2 text-sm font-medium text-accent-strong">
                  Cuadra exacto.
                </p>
              ) : (
                <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm font-medium text-amber-800">
                  {dif < 0 ? `Faltan ${mxn(-dif)}` : `Sobran ${mxn(dif)}`}. Se pide una explicación antes de cerrar.
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            disabled={!contado}
            onClick={() => setPaso(2)}
            className="rounded-xl bg-ink py-3 text-sm font-semibold text-white transition-colors enabled:hover:bg-black disabled:bg-surface disabled:text-ink-faint md:col-span-2"
          >
            Cerrar el corte
          </button>
        </div>
      )}

      {paso === 2 && (
        <div key="p2" className="mt-5 grid animate-toast items-start gap-3 md:grid-cols-[1fr_1.2fr]">
          <div className="mx-auto w-full max-w-xs rounded-md border border-line bg-white px-5 py-6 font-mono text-xs shadow-[0_20px_40px_-24px_rgba(11,12,13,0.35)]">
            <p className="text-center text-sm font-semibold">CORTE DE CAJA</p>
            <p className="text-center text-ink-faint">C-000013</p>
            <div className="my-3 border-t border-line" />
            {ventasTurno.map((x) => (
              <p key={x.m} className="flex justify-between">
                <span>{x.m}</span>
                <span>{mxn(x.v)}</span>
              </p>
            ))}
            <div className="my-3 border-t border-line" />
            {reparto.map((r) => (
              <p key={r.quien} className="flex justify-between">
                <span>{r.quien}</span>
                <span>{mxn(r.toca)}</span>
              </p>
            ))}
            <div className="my-3 border-t border-line" />
            <p className="flex justify-between">
              <span>Debía haber</span>
              <span>{mxn(debia)}</span>
            </p>
            <p className="flex justify-between">
              <span>Contado</span>
              <span>{mxn(n)}</span>
            </p>
            <p className="flex justify-between font-semibold">
              <span>Diferencia</span>
              <span>{mxn(n - debia)}</span>
            </p>
          </div>
          <div className="space-y-3">
            <div className="rounded-2xl border border-line bg-white p-4">
              <p className="flex items-center gap-2 font-medium">
                <span className="grid size-5 place-items-center rounded-full bg-accent text-[11px] text-white">✓</span>
                Corte cerrado
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                Los pagos al equipo quedaron registrados y el ticket se puede descargar en PDF.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-4">
              <p className="text-xs text-ink-soft">Le queda al negocio hoy</p>
              <p className="mt-1 text-3xl font-semibold tracking-tight">{mxn(negocio)}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setPaso(0);
                setContado("");
              }}
              className="w-full rounded-xl border border-line-strong py-3 text-sm font-medium transition-colors hover:bg-surface"
            >
              Probar otra vez
            </button>
          </div>
        </div>
      )}
      <p className="mt-3 text-right font-mono text-[10px] text-ink-faint">Datos de ejemplo</p>
    </div>
  );
}

/* ---------- Analítica ---------- */

type Period = "Semana" | "Mes" | "Año";
const data: Record<
  Period,
  { ingresos: number; citas: number; ticket: number; ocupacion: number; bars: number[]; labels: string[] }
> = {
  Semana: {
    ingresos: 18450,
    citas: 82,
    ticket: 225,
    ocupacion: 71,
    bars: [40, 55, 48, 66, 62, 95, 70],
    labels: ["L", "M", "M", "J", "V", "S", "D"],
  },
  Mes: {
    ingresos: 76900,
    citas: 341,
    ticket: 226,
    ocupacion: 68,
    bars: [62, 74, 69, 88],
    labels: ["S1", "S2", "S3", "S4"],
  },
  Año: {
    ingresos: 842300,
    citas: 3720,
    ticket: 226,
    ocupacion: 64,
    bars: [48, 52, 60, 58, 63, 66, 61, 70, 72, 75, 80, 92],
    labels: ["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
  },
};
const team = [
  { name: "Luis", share: 0.46 },
  { name: "Beto", share: 0.34 },
  { name: "Sam", share: 0.2 },
];

function Analitica() {
  const [period, setPeriod] = useState<Period>("Semana");
  const d = data[period];
  const num = (n: number) => new Intl.NumberFormat("es-MX").format(n);
  const kpis = [
    { k: "Ingresos", v: d.ingresos, f: mxn },
    { k: "Citas", v: d.citas, f: num },
    { k: "Ticket promedio", v: d.ticket, f: mxn },
    { k: "Ocupación", v: d.ocupacion, f: (n: number) => `${n}%` },
  ];
  return (
    <div className="p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className={label}>Analítica</p>
          <h3 className="mt-1 text-lg font-semibold">Cómo va tu negocio</h3>
        </div>
        <div className="flex gap-1 rounded-full border border-line bg-surface p-1 text-xs">
          {(Object.keys(data) as Period[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              className={`rounded-full px-3 py-1.5 font-medium transition-colors ${
                period === p ? "bg-ink text-white" : "text-ink-soft hover:text-ink"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {kpis.map((x) => (
          <div key={x.k} className="rounded-2xl border border-line bg-white p-4">
            <p className="text-xs text-ink-soft">{x.k}</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight">
              <AnimatedNumber value={x.v} format={x.f} />
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-2xl border border-line bg-white p-4">
          <p className="text-xs text-ink-soft">
            Ingresos por {period === "Semana" ? "día" : period === "Mes" ? "semana" : "mes"}
          </p>
          <div className="mt-4 flex h-36 items-end gap-1.5">
            {d.bars.map((h, i) => (
              <div key={period + i} className="flex h-full flex-1 flex-col items-center gap-1.5">
                <div className="flex w-full flex-1 items-end">
                  <div
                    className={`w-full animate-slide-in rounded-md ${
                      h === Math.max(...d.bars) ? "bg-gradient-to-t from-accent-strong to-accent" : "bg-ink/10"
                    }`}
                    style={{ height: `${h}%`, animationDelay: `${i * 30}ms` }}
                  />
                </div>
                <span className="font-mono text-[10px] text-ink-faint">{d.labels[i]}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-line bg-white p-4">
          <p className="text-xs text-ink-soft">Ingresos por profesional</p>
          <ul className="mt-4 space-y-4">
            {team.map((t) => (
              <li key={t.name}>
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{t.name}</span>
                  <span className="font-mono tabular-nums text-ink-soft">
                    <AnimatedNumber value={Math.round(d.ingresos * t.share)} format={mxn} />
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-ink/[0.06]">
                  <div className="h-full rounded-full bg-ink" style={{ width: `${t.share * 100 * 2}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-3 text-right font-mono text-[10px] text-ink-faint">Datos de ejemplo</p>
    </div>
  );
}

/* ---------- Contenedor ---------- */

const tabs = [
  { id: "reservas", label: "Reservas", hint: "Reserva una cita de prueba" },
  { id: "cobro", label: "Cobro", hint: "Cobra un servicio y un producto" },
  { id: "corte", label: "Corte de caja", hint: "Cuenta el efectivo y cierra el día" },
  { id: "analitica", label: "Analítica", hint: "Cambia el periodo" },
] as const;

export function ProductTour() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("reservas");
  const current = tabs.find((t) => t.id === tab)!;
  return (
    <div>
      <div className="mb-5 flex flex-col items-center gap-3">
        <div
          role="tablist"
          aria-label="Módulos"
          className="no-scrollbar inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-surface p-1"
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={tab === t.id}
              aria-controls={`panel-${t.id}`}
              onClick={() => setTab(t.id)}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                tab === t.id
                  ? "bg-white text-ink shadow-[0_2px_10px_-2px_rgba(11,12,13,0.18)]"
                  : "text-ink-soft hover:text-ink"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <p className="font-mono text-xs text-ink-soft">{current.hint}. Es interactivo.</p>
      </div>

      <div className="ring-gradient overflow-hidden rounded-[28px] bg-white shadow-[0_50px_100px_-40px_rgba(91,59,230,0.35),0_20px_40px_-30px_rgba(11,12,13,0.3)]">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="size-2.5 rounded-full bg-ink/10" />
          <span className="size-2.5 rounded-full bg-ink/10" />
          <span className="size-2.5 rounded-full bg-ink/10" />
          <span className="ml-3 truncate rounded-md bg-surface px-3 py-1 font-mono text-[11px] text-ink-faint">
            app.gestally.com/{tab}
          </span>
          <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-[11px] text-accent-strong">
            <span className="size-1.5 animate-pulse-dot rounded-full bg-accent" /> En vivo
          </span>
        </div>
        <div id={`panel-${tab}`} role="tabpanel" key={tab} className="animate-toast">
          {tab === "reservas" && <Reservas />}
          {tab === "cobro" && <Cobro />}
          {tab === "corte" && <Corte />}
          {tab === "analitica" && <Analitica />}
        </div>
      </div>
    </div>
  );
}
