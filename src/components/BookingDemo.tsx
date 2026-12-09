"use client";

import { useMemo, useState } from "react";
import { mxn } from "@/lib/site";

// Demo interactivo: el visitante reserva una cita y la ve llegar a la agenda.
// Nombres, servicios y precios son de ejemplo.

const services = [
  { id: "corte", name: "Corte", min: 30, price: 180 },
  { id: "combo", name: "Corte y barba", min: 45, price: 250 },
  { id: "barba", name: "Barba", min: 20, price: 120 },
];
const pros = ["Luis", "Beto"];
const allSlots = ["10:00", "10:45", "11:30", "12:15", "13:00", "16:00", "16:45", "17:30"];

type Appt = { time: string; name: string; service: string; pro: string; fresh?: boolean };

const initial: Appt[] = [
  { time: "10:00", name: "Diego R.", service: "Corte y barba", pro: "Luis" },
  { time: "11:30", name: "Kevin S.", service: "Corte", pro: "Beto" },
  { time: "13:00", name: "Mario P.", service: "Barba", pro: "Luis" },
  { time: "16:45", name: "Jorge L.", service: "Corte", pro: "Beto" },
];

function Step({ n, label, done }: { n: number; label: string; done: boolean }) {
  return (
    <p className="flex items-center gap-2 text-xs font-medium text-ink-soft">
      <span
        className={`grid size-5 place-items-center rounded-full font-mono text-[10px] transition-colors ${
          done ? "bg-accent text-accent-ink" : "border border-line-strong"
        }`}
      >
        {done ? "✓" : n}
      </span>
      {label}
    </p>
  );
}

export function BookingDemo() {
  const [service, setService] = useState<string | null>(null);
  const [pro, setPro] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [agenda, setAgenda] = useState<Appt[]>(initial);
  const [booked, setBooked] = useState<Appt | null>(null);

  const taken = useMemo(() => new Set(agenda.filter((a) => !pro || a.pro === pro).map((a) => a.time)), [agenda, pro]);
  const ready = service && pro && slot;
  const svc = services.find((s) => s.id === service);

  const book = () => {
    if (!ready || !svc) return;
    const appt: Appt = { time: slot, name: "Tú", service: svc.name, pro, fresh: true };
    setAgenda((a) => [...a.map((x) => ({ ...x, fresh: false })), appt].sort((x, y) => x.time.localeCompare(y.time)));
    setBooked(appt);
  };

  const reset = () => {
    setService(null);
    setPro(null);
    setSlot(null);
    setBooked(null);
    setAgenda(initial);
  };

  const chip = (active: boolean, disabled = false) =>
    `rounded-xl border px-3 py-2 text-sm transition-all duration-150 ${
      disabled
        ? "cursor-not-allowed border-line text-ink-faint line-through"
        : active
          ? "border-accent bg-accent-soft text-ink shadow-[0_0_0_1px_var(--accent)]"
          : "border-line bg-white/[0.02] text-ink-soft hover:border-line-strong hover:text-ink"
    }`;

  return (
    <div className="ring-gradient overflow-hidden rounded-[28px] bg-surface/80 shadow-[0_40px_120px_-40px_rgba(45,225,194,0.35)] backdrop-blur">
      {/* Barra tipo ventana */}
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="ml-3 truncate rounded-md bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-ink-faint">
          gestaly.com/tu-negocio
        </span>
        <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-[11px] text-accent">
          <span className="size-1.5 animate-pulse-dot rounded-full bg-accent" /> Demo en vivo
        </span>
      </div>

      <div className="grid md:grid-cols-[1.1fr_1fr]">
        {/* Lado del cliente */}
        <div className="border-b border-line p-5 sm:p-6 md:border-b-0 md:border-r">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">Lo que ve tu cliente</p>
          <h3 className="mt-1 text-lg font-semibold">Reserva tu cita</h3>

          <div className="mt-5 space-y-5">
            <div>
              <Step n={1} label="Servicio" done={!!service} />
              <div className="mt-2 grid grid-cols-3 gap-2">
                {services.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setService(s.id)}
                    className={chip(service === s.id)}
                    disabled={!!booked}
                  >
                    <span className="block font-medium text-ink">{s.name}</span>
                    <span className="block font-mono text-[11px] text-ink-faint">
                      {s.min} min, {mxn(s.price)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Step n={2} label="Profesional" done={!!pro} />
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
                    <span className="grid size-6 place-items-center rounded-full bg-white/10 text-[11px] font-semibold">
                      {p[0]}
                    </span>
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Step n={3} label="Horario de hoy" done={!!slot} />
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
                className="w-full rounded-xl border border-line-strong py-3 text-sm font-medium text-ink transition-colors hover:bg-white/5"
              >
                Probar otra vez
              </button>
            ) : (
              <button
                type="button"
                onClick={book}
                disabled={!ready}
                className="w-full rounded-xl bg-accent py-3 text-sm font-semibold text-accent-ink transition-all duration-200 enabled:hover:brightness-110 disabled:bg-white/[0.06] disabled:text-ink-faint"
              >
                {ready ? `Reservar ${svc?.name.toLowerCase()} a las ${slot}` : "Elige servicio, profesional y hora"}
              </button>
            )}
            <p className="text-center text-xs text-ink-faint">Sin crear cuenta. Solo nombre y teléfono.</p>
          </div>
        </div>

        {/* Lado del negocio */}
        <div className="relative bg-bg/40 p-5 sm:p-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">Lo que ves tú</p>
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
                  a.fresh ? "animate-slide-in border-accent/60 bg-accent-soft" : "border-line bg-white/[0.02]"
                }`}
              >
                <span className="w-11 font-mono text-xs tabular-nums text-ink-soft">{a.time}</span>
                <span
                  className={`h-7 w-0.5 rounded-full ${a.pro === "Luis" ? "bg-accent" : "bg-lime"}`}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{a.name}</p>
                  <p className="truncate text-xs text-ink-faint">
                    {a.service} con {a.pro}
                  </p>
                </div>
                {a.fresh ? (
                  <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-[10px] font-semibold text-accent-ink">
                    NUEVA
                  </span>
                ) : (
                  <span className="font-mono text-[10px] text-ink-faint">OK</span>
                )}
              </li>
            ))}
          </ul>

          {booked && (
            <div className="mt-4 animate-toast rounded-xl border border-line-strong bg-surface-2 p-3 text-sm shadow-xl">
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
    </div>
  );
}
