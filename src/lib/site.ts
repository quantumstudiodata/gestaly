// Configuración central del sitio. Cambia precios y contacto aquí.
// Lo que se ofrece sale de docs/OFERTA.md: solo funciones que ya existen en el sistema.

export const site = {
  name: "Gestaly",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.gestally.com",
  // [PENDIENTE] confirmar correo y WhatsApp de contacto
  email: null as string | null,
  whatsapp: null as string | null,
  trialDays: 14,
  signupUrl: "#empezar",
  // Oferta de fundadores: pago único de por vida, cupo limitado
  foundersSpots: 100,
};

export type Billing = "monthly" | "yearly" | "lifetime";
export type Size = "solo" | "equipo" | "grande";

export const sizes: { id: Size; label: string; detail: string }[] = [
  { id: "solo", label: "Solo yo", detail: "1 persona" },
  { id: "equipo", label: "Mi equipo", detail: "Hasta 6 personas" },
  { id: "grande", label: "Equipo grande", detail: "7 personas o más" },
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
    tagline: "Para quien trabaja con cita.",
    prices: {
      solo: { monthly: 199, lifetime: 4990 },
      equipo: { monthly: 449, lifetime: 10990 },
      grande: { monthly: 790, lifetime: null },
    },
    features: [
      "Agenda por día, semana y lista",
      "Página de reservas con tu enlace",
      "Pago en línea o por transferencia",
      "Avisos por WhatsApp en un toque",
      "Encuesta de servicio y reseñas",
    ],
  },
  {
    id: "caja",
    name: "Caja",
    tagline: "Agenda, cobro y corte de caja.",
    highlight: true,
    prices: {
      solo: { monthly: 299, lifetime: 7490 },
      equipo: { monthly: 649, lifetime: 15990 },
      grande: { monthly: 990, lifetime: null },
    },
    features: [
      "Todo lo de Agenda",
      "Cobro de servicios y productos",
      "Promociones, descuentos y propinas",
      "Caja con fondo, gastos y corte en 3 pasos",
      "Libreta para tu contador con descargas a Excel",
    ],
  },
  {
    id: "completo",
    name: "Completo",
    tagline: "Para llevar el negocio con números.",
    prices: {
      solo: { monthly: 399, lifetime: 9990 },
      equipo: { monthly: 849, lifetime: 20990 },
      grande: { monthly: 1290, lifetime: null },
    },
    features: [
      "Todo lo de Caja",
      "Comisiones automáticas y pagos al equipo",
      "Finanzas: lo que de verdad le queda al negocio",
      "Meta del mes convertida en meta diaria",
      "Ideas: tus horarios flojos y llenos",
    ],
  },
];

// Tabla comparativa: [Agenda, Caja, Completo]
export const compare: { group: string; rows: { label: string; in: [boolean, boolean, boolean] }[] }[] = [
  {
    group: "Agenda y reservas",
    rows: [
      { label: "Agenda por día, semana y lista", in: [true, true, true] },
      { label: "Página de reservas, sin cuenta del cliente", in: [true, true, true] },
      { label: "Pago en línea o por transferencia", in: [true, true, true] },
      { label: "Avisos y recordatorios por WhatsApp", in: [true, true, true] },
      { label: "Encuesta de servicio y reseñas", in: [true, true, true] },
    ],
  },
  {
    group: "Cobro y caja",
    rows: [
      { label: "Cobro de servicios y productos con folio", in: [false, true, true] },
      { label: "Promociones, descuentos y propinas", in: [false, true, true] },
      { label: "Efectivo, tarjeta, transferencia y pago dividido", in: [false, true, true] },
      { label: "Caja con fondo, gastos y depósitos", in: [false, true, true] },
      { label: "Corte de caja en 3 pasos con ticket", in: [false, true, true] },
      { label: "Libreta para el contador y descargas a Excel", in: [false, true, true] },
    ],
  },
  {
    group: "Equipo y finanzas",
    rows: [
      { label: "Comisiones automáticas, sueldos y renta de silla", in: [false, false, true] },
      { label: "Pagos, pendientes y faltantes del equipo", in: [false, false, true] },
      { label: "Finanzas y ganancia real", in: [false, false, true] },
      { label: "Meta del mes y meta diaria por persona", in: [false, false, true] },
      { label: "Ideas: horarios flojos y fechas que vienen", in: [false, false, true] },
      { label: "Puestos a la medida y permisos por persona", in: [false, false, true] },
    ],
  },
];

export const mxn = (n: number) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(n);
