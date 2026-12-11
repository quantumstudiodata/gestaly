// Planes vigentes (diciembre 2026). Dos planes con todo incluido: solo cambia cuántas personas usan el sistema.
// El análisis está en docs/PRECIOS.md. Cambia precios aquí.

export type Periodo = "mensual" | "anual" | "vida";

export type Plan2 = {
  id: "independiente" | "negocio";
  nombre: string;
  para: string;
  personas: string;
  mensual: number;
  vida: number;
};

// El anual cuesta 10 mensualidades (2 meses gratis).
export const anualDe = (mensual: number) => mensual * 10;

export const planes2: Plan2[] = [
  {
    id: "independiente",
    nombre: "Independiente",
    para: "Barberos, estilistas, manicuristas y quien trabaja por su cuenta.",
    personas: "1 persona",
    mensual: 199,
    vida: 3990,
  },
  {
    id: "negocio",
    nombre: "Negocio",
    para: "Barberías, estéticas, salones y spas con equipo.",
    personas: "Equipo sin límite",
    mensual: 499,
    vida: 9990,
  },
];

// Lo que trae cada plan, en grupos. El de Negocio suma lo del Independiente.
export const detalle: Record<Plan2["id"], { previo?: string; grupos: { t: string; items: string[] }[] }> = {
  independiente: {
    grupos: [
      {
        t: "Agenda y reservas",
        items: [
          "Tu página de reservas con tu propio enlace",
          "Tus clientes reservan sin crear cuenta",
          "Anticipo o pago en línea, o por transferencia",
          "Avisos por WhatsApp sin costo por mensaje",
          "Bloquea horarios, días y descansos",
        ],
      },
      {
        t: "Cobro y caja",
        items: [
          "Efectivo, tarjeta o transferencia, con cambio",
          "Descuentos, propinas, promociones y pago dividido",
          "Corte de caja en 3 pasos con ticket y PDF",
        ],
      },
      {
        t: "Tus números",
        items: [
          "Ganancia real después de gastos",
          "Meta del mes convertida en meta diaria",
          "Ideas para llenar tus horarios flojos",
          "Historial de cambios y descargas a Excel",
        ],
      },
    ],
  },
  negocio: {
    previo: "Todo lo del plan Independiente, más:",
    grupos: [
      {
        t: "Tu equipo",
        items: [
          "Usuarios sin límite, al mismo precio",
          "Agenda por persona, por día, semana o lista",
          "Comisión, monto por servicio, sueldo, sueldo más porcentaje o renta de silla",
          "Libreta semanal de comisiones que se llena sola",
          "Pagos al equipo y faltantes con su motivo",
        ],
      },
      {
        t: "Control",
        items: [
          "Puestos listos o hechos a tu medida",
          "Prende y apaga cada permiso por puesto",
          "Ventas y metas por persona",
          "Reseñas por especialista",
        ],
      },
    ],
  },
};

// Lo mismo en los dos planes.
export const incluye: string[] = [
  "Agenda y página de reservas con tu enlace",
  "Tus clientes reservan sin crear cuenta",
  "Pago en línea o por transferencia",
  "Avisos por WhatsApp sin costo por mensaje",
  "Cobro, propinas, promociones y pago dividido",
  "Caja y corte en 3 pasos con ticket",
  "Comisiones, sueldo o renta de silla, automáticos",
  "Reportes, ganancia real y meta diaria",
  "Usuarios, puestos y permisos a tu medida",
  "Descargas a Excel para tu contador",
];

// Precios publicados por cada marca en su página, consultados el 11 de diciembre de 2026.
// Antes de impuestos. Revisar antes de cada cambio en la página.
export const competencia = {
  fecha: "11 de diciembre de 2026",
  marcas: [
    {
      nombre: "Booksy",
      precio: (n: number) => 499 + 100 * Math.max(0, n - 1),
      moneda: "MXN",
      nota: "$499 al mes más $100 por cada persona extra.",
    },
    {
      nombre: "AgendaPro",
      precio: (n: number) => (n <= 1 ? 299 : 550),
      desde: true,
      moneda: "MXN",
      nota: "Individual $299. Con equipo, Básico desde $550 y sube según profesionales. WhatsApp extra: $100 por 50 mensajes.",
    },
    {
      nombre: "Fresha",
      precio: (n: number) => (n <= 1 ? 19.95 : 14.95 * n),
      moneda: "USD",
      nota: "US$19.95 solo, o US$14.95 por persona. 20% por cada cliente nuevo de su directorio.",
    },
  ],
  fuentes: [
    { nombre: "Booksy México", url: "https://biz.booksy.com/es-mx/precios" },
    { nombre: "AgendaPro México", url: "https://agendapro.com/mx/planes" },
    { nombre: "Fresha", url: "https://fresha.com/pricing" },
  ],
};

export const precioGestaly = (n: number) => (n <= 1 ? 199 : 499);

export const preguntas: { p: string; r: string }[] = [
  {
    p: "¿Necesito tarjeta para la prueba?",
    r: "No. Tienes 14 días con todo incluido y no pedimos tarjeta. Si te gusta, eliges tu plan.",
  },
  {
    p: "¿Mis clientes tienen que descargar algo o crear una cuenta?",
    r: "No. Reservan desde tu enlace en el navegador, sin crear cuenta. Si quieren, pueden crear una para ver sus citas.",
  },
  {
    p: "¿Cobran comisión por cita o por cliente nuevo?",
    r: "No. Pagas un precio fijo al mes y ya. Si cobras en línea, la comisión del pago con tarjeta la paga tu cliente.",
  },
  {
    p: "¿Los avisos por WhatsApp cuestan?",
    r: "No. Gestaly prepara la confirmación y el recordatorio, y tú los mandas desde tu WhatsApp con un toque. No hay costo por mensaje.",
  },
  {
    p: "¿Sirve si trabajo solo?",
    r: "Sí. El plan Independiente trae todo: agenda, reservas, cobro, caja y reportes, para una persona.",
  },
  {
    p: "¿Puedo dar permisos distintos a cada persona?",
    r: "Sí. Creas usuarios y les das un puesto: Titular, Administrador, Encargada, Profesional, Recepcionista o uno a tu medida. Prendes y apagas cada permiso.",
  },
  {
    p: "¿Funciona en celular?",
    r: "Sí. Se instala como app en celular, tableta y computadora, y todo queda sincronizado.",
  },
  {
    p: "¿Puedo cancelar cuando quiera?",
    r: "Sí, desde tu cuenta y sin llamadas. Tu plan sigue activo hasta que termine el periodo que ya pagaste.",
  },
  {
    p: "¿Qué pasa con mi información si cancelo?",
    r: "Es tuya. Antes de irte puedes descargar tus ventas, movimientos y reportes en Excel.",
  },
  {
    p: "¿Cómo pago?",
    r: "Con tarjeta de crédito o débito, a través de Stripe. El plan anual y el de por vida también se pueden pagar en un solo pago.",
  },
  {
    p: "¿Qué es el plan de por vida?",
    r: "Un pago único para los primeros 100 negocios. Usas tu plan sin mensualidades mientras Gestaly exista. Las condiciones están en los términos.",
  },
];
