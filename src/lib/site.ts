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

export type Plan = {
  id: string;
  name: string;
  tagline: string;
  monthly: number;
  yearly: number;
  lifetime: number | null; // null = no disponible de por vida
  highlight?: boolean;
  features: string[];
};

export const plans: Plan[] = [
  {
    id: "independiente",
    name: "Independiente",
    tagline: "Para quien trabaja por su cuenta.",
    monthly: 249,
    yearly: 2490,
    lifetime: 5990,
    features: [
      "1 profesional",
      "Página de reservas con tu enlace",
      "Recordatorios automáticos",
      "Clientes e historial ilimitados",
      "Importa tus clientes desde Excel",
    ],
  },
  {
    id: "negocio",
    name: "Negocio",
    tagline: "Para el local con equipo.",
    monthly: 649,
    yearly: 6490,
    lifetime: 14990,
    highlight: true,
    features: [
      "Hasta 6 profesionales",
      "Todo lo de Independiente",
      "Agenda por profesional",
      "Reportes de ventas y ocupación",
      "Permisos para tu equipo",
    ],
  },
  {
    id: "sucursales",
    name: "Sucursales",
    tagline: "Para marcas con más de un local.",
    monthly: 1490,
    yearly: 14900,
    lifetime: null,
    features: [
      "Hasta 3 sucursales",
      "Profesionales ilimitados",
      "Todo lo de Negocio",
      "Reportes por sucursal",
      "Sucursal extra por $390 al mes",
    ],
  },
];

export const mxn = (n: number) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(n);
