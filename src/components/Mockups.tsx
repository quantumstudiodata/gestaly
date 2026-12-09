// Maquetas de la app hechas en código. Los nombres son de ejemplo.

const frame = "rounded-3xl border border-line bg-surface shadow-[0_24px_60px_-30px_rgba(30,27,23,0.35)]";

const appointments = [
  { time: "10:00", name: "Diego R.", service: "Corte y barba", who: "Luis", state: "Confirmada" },
  { time: "10:45", name: "Andrés M.", service: "Corte clásico", who: "Beto", state: "Confirmada" },
  { time: "11:30", name: "Kevin S.", service: "Fade", who: "Luis", state: "En línea" },
  { time: "12:15", name: "Mario P.", service: "Barba", who: "Beto", state: "Pendiente" },
  { time: "13:00", name: "Jorge L.", service: "Corte y barba", who: "Luis", state: "En línea" },
];

function Badge({ state }: { state: string }) {
  const tone =
    state === "Confirmada"
      ? "bg-primary-soft text-primary"
      : state === "En línea"
        ? "bg-muted text-ink"
        : "bg-transparent text-amber ring-1 ring-amber/50";
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${tone}`}>{state}</span>;
}

export function AgendaMock() {
  return (
    <div className={`${frame} overflow-hidden`} role="img" aria-label="Maqueta de la agenda del día en Gestaly">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <div>
          <p className="text-xs text-ink-soft">Hoy, martes</p>
          <p className="font-display text-lg font-semibold">Agenda</p>
        </div>
        <div className="flex gap-1.5 text-xs">
          <span className="rounded-full bg-primary px-3 py-1 font-medium text-primary-ink">Todos</span>
          <span className="rounded-full border border-line px-3 py-1">Luis</span>
          <span className="rounded-full border border-line px-3 py-1">Beto</span>
        </div>
      </div>
      <ul className="divide-y divide-line">
        {appointments.map((a) => (
          <li key={a.time} className="flex items-center gap-4 px-5 py-3.5">
            <span className="w-12 font-display text-sm font-semibold tabular-nums">{a.time}</span>
            <span className="h-9 w-1 rounded-full bg-primary/70" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{a.name}</p>
              <p className="truncate text-xs text-ink-soft">
                {a.service} con {a.who}
              </p>
            </div>
            <Badge state={a.state} />
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between bg-muted/60 px-5 py-3 text-xs text-ink-soft">
        <span>5 citas hoy</span>
        <span>
          <span className="text-amber">●</span> 2 reservadas en línea mientras dormías
        </span>
      </div>
    </div>
  );
}

export function BookingMock() {
  const slots = ["10:00", "10:45", "11:30", "12:15", "16:00", "16:45"];
  return (
    <div className={`${frame} p-5`} role="img" aria-label="Maqueta de la página de reservas">
      <p className="text-xs text-ink-soft">gestaly.com/tu-negocio</p>
      <p className="mt-1 font-display text-base font-semibold">Elige tu horario</p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {slots.map((s, i) => (
          <span
            key={s}
            className={`rounded-lg border py-2 text-center text-sm tabular-nums ${
              i === 2 ? "border-primary bg-primary text-primary-ink" : "border-line"
            }`}
          >
            {s}
          </span>
        ))}
      </div>
      <span className="mt-4 block rounded-lg bg-primary py-2.5 text-center text-sm font-medium text-primary-ink">
        Reservar sin crear cuenta
      </span>
    </div>
  );
}

export function ReminderMock() {
  return (
    <div className={`${frame} p-5`} role="img" aria-label="Maqueta de un recordatorio automático">
      <p className="text-xs text-ink-soft">Recordatorio automático</p>
      <div className="mt-3 rounded-2xl rounded-tl-sm bg-muted p-4 text-sm leading-relaxed">
        Hola Diego, te esperamos mañana a las 10:00 para tu corte y barba con Luis.
        <div className="mt-3 flex gap-2">
          <span className="rounded-md bg-primary px-3 py-1 text-xs font-medium text-primary-ink">Confirmar</span>
          <span className="rounded-md border border-line px-3 py-1 text-xs">Cambiar hora</span>
        </div>
      </div>
    </div>
  );
}

export function ClientMock() {
  return (
    <div className={`${frame} p-5`} role="img" aria-label="Maqueta de la ficha de un cliente">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-full bg-primary-soft font-display font-semibold text-primary">
          DR
        </span>
        <div>
          <p className="text-sm font-medium">Diego R.</p>
          <p className="text-xs text-ink-soft">Cliente desde marzo</p>
        </div>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-lg bg-muted/70 p-3">
          <dt className="text-xs text-ink-soft">Visitas</dt>
          <dd className="font-display text-lg font-semibold">12</dd>
        </div>
        <div className="rounded-lg bg-muted/70 p-3">
          <dt className="text-xs text-ink-soft">Prefiere</dt>
          <dd className="font-medium">Fade, con Luis</dd>
        </div>
      </dl>
      <p className="mt-3 text-xs text-ink-soft">Nota: navaja solo en la nuca.</p>
    </div>
  );
}

export function ReportMock() {
  const bars = [38, 52, 46, 64, 58, 80, 72];
  const days = ["L", "M", "M", "J", "V", "S", "D"];
  return (
    <div className={`${frame} p-5`} role="img" aria-label="Maqueta del reporte semanal">
      <p className="text-xs text-ink-soft">Esta semana</p>
      <p className="font-display text-base font-semibold">Citas por día</p>
      <div className="mt-4 flex h-28 items-end gap-2">
        {bars.map((h, i) => (
          <div key={i} className="flex h-full flex-1 flex-col items-center gap-1.5">
            <div className="flex w-full flex-1 items-end">
              <div
                className={`w-full rounded-md ${i === 5 ? "bg-amber" : "bg-primary/80"}`}
                style={{ height: `${h}%` }}
              />
            </div>
            <span className="text-[11px] text-ink-soft">{days[i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
