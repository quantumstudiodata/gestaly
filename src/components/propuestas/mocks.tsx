// Maquetas de la app para las propuestas de landing. Nombres y cifras son de ejemplo.

const mono = "font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint";

export function AppFrame({
  url = "app.gestally.com",
  children,
  className = "",
}: {
  url?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-line bg-white shadow-[0_40px_80px_-40px_rgba(30,20,80,0.35),0_12px_24px_-16px_rgba(11,12,13,0.2)] ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-line bg-surface/60 px-3 py-2.5">
        <span className="size-2 rounded-full bg-ink/10" />
        <span className="size-2 rounded-full bg-ink/10" />
        <span className="size-2 rounded-full bg-ink/10" />
        <span className="ml-2 truncate rounded bg-white px-2 py-0.5 font-mono text-[10px] text-ink-faint">
          {url}
        </span>
      </div>
      {children}
    </div>
  );
}

export function PhoneFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative mx-auto w-[280px] rounded-[44px] border border-line-strong bg-white p-2.5 shadow-[0_50px_100px_-40px_rgba(30,20,80,0.45),0_20px_30px_-20px_rgba(11,12,13,0.25)] ${className}`}
    >
      <div className="overflow-hidden rounded-[36px] border border-line bg-white">
        <div className="flex items-center justify-between px-6 pb-1 pt-3 font-mono text-[10px] text-ink-soft">
          <span>9:41</span>
          <span className="h-4 w-20 rounded-full bg-ink" />
          <span>100%</span>
        </div>
        {children}
      </div>
    </div>
  );
}

function Ring({ pct, size = 72 }: { pct: number; size?: number }) {
  const r = 30;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 72 72" width={size} height={size} aria-hidden="true">
      <circle
        cx="36"
        cy="36"
        r={r}
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.08"
        strokeWidth="7"
      />
      <circle
        cx="36"
        cy="36"
        r={r}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={`${(pct / 100) * c} ${c}`}
        transform="rotate(-90 36 36)"
      />
      <text
        x="36"
        y="40"
        textAnchor="middle"
        className="fill-ink font-mono text-[13px] font-semibold"
      >
        {pct}%
      </text>
    </svg>
  );
}

export function InicioMock() {
  return (
    <div className="p-4 text-left">
      <p className={mono}>Inicio</p>
      <div className="mt-3 flex items-center justify-between rounded-2xl border border-line p-4">
        <div>
          <p className="text-xs text-ink-soft">Hoy llevan</p>
          <p className="text-3xl font-semibold tracking-tight">$7,770</p>
          <p className="mt-1 text-xs text-ink-faint">Meta del día $11,400</p>
        </div>
        <Ring pct={68} />
      </div>
      <p className={`${mono} mt-4`}>Equipo hoy</p>
      <ul className="mt-2 divide-y divide-line text-sm">
        {[
          ["Luis", "8 servicios", "$3,900"],
          ["Beto", "6 servicios", "$2,620"],
          ["Sam", "4 servicios", "$1,250"],
        ].map(([n, s, v]) => (
          <li key={n} className="flex items-center justify-between py-2">
            <span className="flex items-center gap-2">
              <span className="grid size-6 place-items-center rounded-full bg-accent-soft text-[10px] font-semibold text-accent-strong">
                {n[0]}
              </span>
              <span className="font-medium">{n}</span>
              <span className="text-xs text-ink-faint">{s}</span>
            </span>
            <span className="font-mono text-xs">{v}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AgendaMock() {
  const rows = [
    ["10:00", "Diego R.", "Corte y barba", "Luis", "Pagada en línea"],
    ["10:45", "Andrés M.", "Corte", "Beto", "Confirmada"],
    ["11:30", "Kevin S.", "Fade", "Luis", "Transferencia"],
    ["12:15", "Mario P.", "Barba", "Sam", "Confirmada"],
  ];
  return (
    <div className="p-4 text-left">
      <div className="flex items-center justify-between">
        <p className={mono}>Citas y agenda</p>
        <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] font-medium text-white">
          Agregar cita
        </span>
      </div>
      <div className="relative mt-3 space-y-2">
        <div
          className="absolute left-12 right-0 top-[54px] h-px bg-accent"
          aria-hidden="true"
        >
          <span className="absolute -left-1 -top-1 size-2 rounded-full bg-accent" />
        </div>
        {rows.map(([t, n, s, p, e]) => (
          <div key={t} className="flex items-center gap-3">
            <span className="w-10 font-mono text-[11px] text-ink-faint">
              {t}
            </span>
            <div className="flex flex-1 items-center justify-between rounded-xl border border-line bg-white px-3 py-2">
              <span>
                <span className="block text-sm font-medium">{n}</span>
                <span className="block text-[11px] text-ink-faint">
                  {s} con {p}
                </span>
              </span>
              <span className="text-[10px] text-ink-soft">{e}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CobroMock() {
  return (
    <div className="p-4 text-left">
      <p className={mono}>Cobrar</p>
      <div className="mt-3 grid grid-cols-3 gap-1.5 text-center text-[11px]">
        {["Qué se hizo", "Quién atendió", "Cómo pagó"].map((x, i) => (
          <span
            key={x}
            className={`rounded-lg py-1.5 ${i === 2 ? "bg-ink text-white" : "bg-surface text-ink-soft"}`}
          >
            {x}
          </span>
        ))}
      </div>
      <ul className="mt-3 divide-y divide-line text-sm">
        <li className="flex justify-between py-2">
          <span>Corte y barba</span>
          <span className="font-mono">$250</span>
        </li>
        <li className="flex justify-between py-2">
          <span>Cera para cabello</span>
          <span className="font-mono">$160</span>
        </li>
      </ul>
      <div className="mt-2 grid grid-cols-3 gap-1.5 text-[11px]">
        {["Efectivo", "Tarjeta", "Transferencia"].map((m) => (
          <span
            key={m}
            className={`rounded-lg border py-1.5 text-center ${m === "Tarjeta" ? "border-ink bg-ink text-white" : "border-line"}`}
          >
            {m}
          </span>
        ))}
      </div>
      <div className="mt-3 rounded-xl bg-surface p-3">
        <p className="text-3xl font-semibold tracking-tight">$451</p>
        <p className="text-[11px] text-ink-soft">
          $410 de servicios y productos + $41 de propina
        </p>
      </div>
    </div>
  );
}

export function CorteMock() {
  return (
    <div className="p-4 text-left text-sm">
      <div className="flex items-center justify-between">
        <p className={mono}>Corte de caja C-000013</p>
        <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-medium text-accent-strong">
          Cuadra
        </span>
      </div>
      <p className="mt-3 text-xs font-medium">Lo que se vendió</p>
      <ul className="mt-1 text-xs text-ink-soft">
        {[
          ["Efectivo", "$2,340"],
          ["Tarjeta", "$4,180"],
          ["Transferencia", "$1,250"],
        ].map(([a, b]) => (
          <li key={a} className="flex justify-between py-0.5">
            <span>{a}</span>
            <span className="font-mono text-ink">{b}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs font-medium">A quién le toca</p>
      <ul className="mt-1 text-xs text-ink-soft">
        {[
          ["Luis, 40%", "$1,560"],
          ["Beto, 35%", "$917"],
          ["Sam, sueldo más 10%", "$125"],
          ["Negocio", "$4,988"],
        ].map(([a, b]) => (
          <li key={a} className="flex justify-between py-0.5">
            <span>{a}</span>
            <span className="font-mono text-ink">{b}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex justify-between border-t border-line pt-2 text-xs">
        <span>Debía haber $975</span>
        <span className="font-medium">Contado $975</span>
      </div>
    </div>
  );
}

export function FinanzasMock() {
  const bars = [48, 60, 55, 72, 66, 94, 78];
  return (
    <div className="p-4 text-left">
      <p className={mono}>Finanzas del mes</p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-line p-3">
          <p className="text-[11px] text-ink-soft">Vendido</p>
          <p className="text-xl font-semibold">$76,900</p>
        </div>
        <div className="rounded-xl bg-ink p-3 text-white">
          <p className="text-[11px] text-white/60">Le queda al negocio</p>
          <p className="text-xl font-semibold">$31,240</p>
        </div>
      </div>
      <div className="mt-3 flex h-24 items-end gap-1.5">
        {bars.map((h, i) => (
          <div
            key={i}
            className={`flex-1 rounded-md ${i === 5 ? "bg-accent" : "bg-ink/10"}`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <p className="mt-2 text-[11px] text-ink-faint">
        Ventas menos comisiones, sueldos y gastos.
      </p>
    </div>
  );
}

export function ReservaPhone() {
  return (
    <div className="px-4 pb-5 pt-2 text-left">
      <p className="text-center text-sm font-semibold">Tu barbería</p>
      <p className="text-center text-[11px] text-ink-faint">Reserva en línea</p>
      <p className="mt-4 text-xs font-medium">Servicio</p>
      <div className="mt-1.5 space-y-1.5">
        {[
          ["Corte", "$180", false],
          ["Corte y barba", "$250", true],
          ["Barba", "$120", false],
        ].map(([n, p, on]) => (
          <div
            key={n as string}
            className={`flex justify-between rounded-xl border px-3 py-2 text-sm ${on ? "border-ink bg-ink text-white" : "border-line"}`}
          >
            <span>{n}</span>
            <span className="font-mono">{p}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs font-medium">Hoy</p>
      <div className="mt-1.5 grid grid-cols-3 gap-1.5 font-mono text-[11px]">
        {["10:45", "11:30", "12:15", "13:00", "16:00", "16:45"].map((t) => (
          <span
            key={t}
            className={`rounded-lg border py-1.5 text-center ${t === "12:15" ? "border-accent bg-accent text-white" : "border-line"}`}
          >
            {t}
          </span>
        ))}
      </div>
      <span className="mt-4 block rounded-xl bg-ink py-2.5 text-center text-sm font-medium text-white">
        Reservar a las 12:15
      </span>
      <p className="mt-2 text-center text-[10px] text-ink-faint">
        Sin crear cuenta
      </p>
    </div>
  );
}
