// Configuración central del sitio. Cambia precios y contacto aquí.

export const site = {
  name: "Gestaly",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://gestaly.com",
  // [PENDIENTE] confirmar correo y WhatsApp de contacto
  email: "hola@gestaly.com",
  whatsapp: null as string | null,
  trialDays: 14,
  // [PENDIENTE] canal de recordatorios: "WhatsApp", "correo" o "WhatsApp y correo"
  reminders: null as string | null,
  signupUrl: "#empezar",
  // Oferta de fundadores: pago único de por vida, cupo limitado
  foundersSpots: 100,
};

export type Billing = "monthly" | "yearly" | "lifetime";
export type Size = "solo" | "equipo" | "sucursales";

export const sizes: { id: Size; label: string; detail: string }[] = [
  { id: "solo", label: "Solo yo", detail: "1 profesional" },
  { id: "equipo", label: "Mi equipo", detail: "Hasta 6 profesionales" },
  { id: "sucursales", label: "Varias sucursales", detail: "Hasta 3 sucursales, profesionales ilimitados" },
];

type Price = { monthly: number; lifetime: number | null };

export type Plan = {
  id: string;
  name: string;
  tagline: string;
  highlight?: boolean;
  prices: Record<Size, Price>;
  features: string[];
};

// El anual cuesta 10 mensualidades (2 meses gratis).
export const yearlyOf = (monthly: number) => monthly * 10;

export const plans: Plan[] = [
  {
    id: "agenda",
    name: "Agenda",
    tagline: "Para llenar tu agenda sin contestar mensajes.",
    prices: {
      solo: { monthly: 199, lifetime: 4990 },
      equipo: { monthly: 449, lifetime: 10990 },
      sucursales: { monthly: 999, lifetime: null },
    },
    features: [
      "Reservas en línea con tu enlace",
      "Agenda por profesional",
      "Recordatorios automáticos",
      "Clientes e historial",
      "Importa tus clientes desde Excel",
    ],
  },
  {
    id: "negocio",
    name: "Agenda y Cobro",
    tagline: "Para agendar y cobrar en el mismo lugar.",
    highlight: true,
    prices: {
      solo: { monthly: 299, lifetime: 7490 },
      equipo: { monthly: 649, lifetime: 15990 },
      sucursales: { monthly: 1490, lifetime: null },
    },
    features: [
      "Todo lo de Agenda",
      "Cobro de servicios y productos",
      "Efectivo, tarjeta y transferencia",
      "Corte de caja del día",
      "Ventas por profesional",
    ],
  },
  {
    id: "completo",
    name: "Completo",
    tagline: "Para medir, decidir y crecer.",
    prices: {
      solo: { monthly: 399, lifetime: 9990 },
      equipo: { monthly: 849, lifetime: 20990 },
      sucursales: { monthly: 1890, lifetime: null },
    },
    features: [
      "Todo lo de Agenda y Cobro",
      "Analítica de ingresos y ocupación",
      "Clientes frecuentes y los que dejaron de venir",
      "Rendimiento por profesional",
      "Permisos por rol para tu equipo",
    ],
  },
];

// Tabla comparativa
export const compare: { group: string; rows: { label: string; in: [boolean, boolean, boolean] }[] }[] = [
  {
    group: "Reservas y agenda",
    rows: [
      { label: "Reservas en línea 24/7", in: [true, true, true] },
      { label: "Clientes reservan sin crear cuenta", in: [true, true, true] },
      { label: "Agenda por profesional", in: [true, true, true] },
      { label: "Recordatorios automáticos", in: [true, true, true] },
    ],
  },
  {
    group: "Clientes",
    rows: [
      { label: "Historial y notas por cliente", in: [true, true, true] },
      { label: "Importar desde Excel", in: [true, true, true] },
      { label: "Clientes que dejaron de venir", in: [false, false, true] },
    ],
  },
  {
    group: "Cobro",
    rows: [
      { label: "Cobro de servicios y productos", in: [false, true, true] },
      { label: "Efectivo, tarjeta y transferencia", in: [false, true, true] },
      { label: "Corte de caja del día", in: [false, true, true] },
    ],
  },
  {
    group: "Analítica",
    rows: [
      { label: "Ventas por profesional", in: [false, true, true] },
      { label: "Ingresos, ocupación y ticket promedio", in: [false, false, true] },
      { label: "Rendimiento por profesional", in: [false, false, true] },
      { label: "Permisos por rol", in: [false, false, true] },
    ],
  },
];

export const mxn = (n: number) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(n);
