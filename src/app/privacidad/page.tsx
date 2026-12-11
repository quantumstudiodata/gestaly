import type { Metadata } from "next";
import { Legal, type Seccion } from "@/components/landing/Legal";
import { site } from "@/lib/site";
import "../espejo.css";

export const metadata: Metadata = {
  title: "Aviso de privacidad | Gestaly",
  description: "Cómo trata Gestaly los datos personales.",
  alternates: { canonical: "/privacidad" },
};

const mail = site.email ?? "hola@gestally.com";

const S: Seccion[] = [
  {
    t: "Responsable",
    p: [
      `Gestaly, con operación en ${site.ubicacion}, es responsable del tratamiento de los datos personales de quienes contratan o prueban el servicio, conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares. Para cualquier asunto de privacidad, escríbenos a ${mail}.`,
    ],
  },
  {
    t: "Datos que recabamos",
    p: [
      [
        "De identificación y contacto: nombre, correo, teléfono y nombre del negocio.",
        "De tu cuenta: usuarios, puestos y configuración de tu negocio.",
        "De pago: los procesa Stripe. Nosotros solo recibimos datos limitados, como los últimos dígitos de la tarjeta y el estado del pago.",
        "Técnicos: dirección IP, tipo de dispositivo y navegador, y registros de uso necesarios para la seguridad del servicio.",
      ],
      "No recabamos datos personales sensibles.",
    ],
  },
  {
    t: "Datos de los clientes de tu negocio",
    p: [
      "Los datos de tus clientes y de tu equipo que registras en Gestaly (por ejemplo, nombre y teléfono para una cita) los tratamos por cuenta tuya, como encargados, solo para prestarte el servicio. Tú eres el responsable frente a ellos.",
    ],
  },
  {
    t: "Para qué los usamos",
    p: [
      "Finalidades necesarias para el servicio:",
      [
        "Crear y administrar tu cuenta.",
        "Prestarte el servicio, darte soporte y avisarte de cambios importantes.",
        "Cobrar tu plan y emitir los comprobantes que correspondan.",
        "Proteger la seguridad del servicio y prevenir fraudes.",
        "Cumplir obligaciones legales.",
      ],
      "Finalidades adicionales, que puedes rechazar:",
      ["Enviarte novedades, consejos y promociones de Gestaly.", "Hacer encuestas para mejorar el servicio."],
      `Si no quieres que usemos tus datos para las finalidades adicionales, escríbenos a ${mail}. Esto no afecta tu servicio.`,
    ],
  },
  {
    t: "Con quién los compartimos",
    p: [
      "No vendemos ni rentamos datos personales. Los compartimos solo con proveedores que nos ayudan a prestar el servicio y que están obligados a protegerlos:",
      [
        "Stripe, para procesar pagos.",
        "Proveedores de hospedaje, base de datos y correo, para que el sistema funcione.",
      ],
      "Algunos de estos proveedores pueden estar fuera de México. También podemos entregar datos cuando una autoridad competente lo requiera conforme a la ley.",
    ],
  },
  {
    t: "Tus derechos ARCO",
    p: [
      "Puedes acceder a tus datos, rectificarlos, cancelarlos u oponerte a su uso (derechos ARCO), y revocar tu consentimiento cuando proceda.",
      `Envía tu solicitud a ${mail} con tu nombre, un medio para responderte, una copia de tu identificación y la descripción de lo que pides. Te responderemos en un máximo de 20 días hábiles y, si procede, lo haremos efectivo dentro de los 15 días hábiles siguientes.`,
    ],
  },
  {
    t: "Cookies",
    p: [
      "Usamos solo las cookies necesarias para que funcione la sesión y para recordar preferencias básicas. Si en el futuro usamos herramientas de medición, lo indicaremos aquí y te daremos opción de rechazarlas.",
    ],
  },
  {
    t: "Cuánto tiempo los guardamos",
    p: [
      "Mientras tu cuenta esté activa y después por el tiempo necesario para cumplir obligaciones legales o resolver aclaraciones. Si cancelas, puedes pedirnos que eliminemos tu información.",
    ],
  },
  {
    t: "Cambios a este aviso",
    p: ["Si cambiamos este aviso, publicaremos la versión nueva en esta página con su fecha y, si el cambio es importante, te avisaremos por correo o dentro del sistema."],
  },
];

export default function Privacidad() {
  return (
    <Legal
      titulo="Aviso de privacidad"
      fecha="11 de diciembre de 2026"
      intro="Qué datos personales recabamos, para qué los usamos y cómo puedes ejercer tus derechos."
      secciones={S}
    />
  );
}
