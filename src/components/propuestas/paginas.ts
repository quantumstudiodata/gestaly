import type { Pantalla } from "./pantallas";

export const PAGINAS: {
  id: Pantalla;
  nombre: string;
  titulo: string;
  texto: string;
  puntos: string[];
  plan: string;
  prueba: string;
  hora: string;
  momento: string;
}[] = [
  {
    id: "agenda",
    nombre: "Agenda",
    titulo: "Tu agenda se llena sola.",
    texto:
      "Cada persona del equipo con su columna. Tus clientes reservan desde tu enlace, a cualquier hora, sin crear cuenta.",
    puntos: [
      "Vista por día, semana y lista",
      "Página de reservas con tu enlace",
      "Aviso por WhatsApp listo en un toque",
      "Pago en línea o por transferencia al reservar",
    ],
    plan: "En todos los planes",
    prueba: "Toca un espacio libre para agendar",
    hora: "9:00",
    momento: "Abres y ya sabes a quién atiendes hoy.",
  },
  {
    id: "cobro",
    nombre: "Cobro",
    titulo: "Cobras en tres toques.",
    texto:
      "Quién atendió, qué se hizo y cómo pagó. La venta queda con folio y la comisión se calcula sola.",
    puntos: [
      "Servicios y productos en la misma venta",
      "Efectivo, tarjeta, transferencia, QR o dividido",
      "Promociones, descuentos y propinas",
      "Cada venta con folio y ticket",
    ],
    plan: "Planes Caja y Completo",
    prueba: "Agrega servicios, elige cómo pagó y cobra",
    hora: "11:40",
    momento: "Llega el primer cliente y cobras sin libreta.",
  },
  {
    id: "movimientos",
    nombre: "Movimientos",
    titulo: "Cada peso, con nombre.",
    texto:
      "Ventas, cortes de caja, pagos al equipo, propinas y gastos en un solo historial, el más reciente arriba.",
    puntos: [
      "Filtra por ventas, cortes, equipo o gastos",
      "Toca un renglón y ves el detalle completo",
      "Nada se borra: lo cancelado queda con su motivo",
      "Tu contador lo descarga en Excel",
    ],
    plan: "Planes Caja y Completo",
    prueba: "Filtra y toca un renglón para ver el detalle",
    hora: "17:15",
    momento: "Compras agua con dinero de la caja y queda anotado.",
  },
  {
    id: "analitica",
    nombre: "Analítica",
    titulo: "Sabes cómo vas sin hacer cuentas.",
    texto:
      "Lo vendido, lo que de verdad le queda al negocio y cómo va cada persona, por semana, mes o año.",
    puntos: [
      "Vendido, ganancia real, servicios y ticket promedio",
      "Resultados por persona del equipo",
      "Finanzas después de comisiones y gastos",
      "Meta del mes convertida en meta diaria",
    ],
    plan: "Plan Completo",
    prueba: "Cambia el periodo y las pestañas",
    hora: "21:00",
    momento: "Cierras la caja y ves cómo te fue.",
  },
];
