import type { Metadata } from "next";
import { Legal, type Seccion } from "@/components/landing/Legal";
import { site } from "@/lib/site";
import "../espejo.css";

export const metadata: Metadata = {
  title: "Términos y condiciones | Gestaly",
  description: "Términos y condiciones de uso de Gestaly.",
  alternates: { canonical: "/terminos" },
};

const mail = site.email ?? "hola@gestally.com";

const S: Seccion[] = [
  {
    t: "Quiénes somos y qué aceptas",
    p: [
      `Gestaly es un sistema en línea para agendar, cobrar, llevar la caja y ver reportes de negocios de belleza y cuidado personal. Se opera desde ${site.ubicacion} y se ofrece en ${site.url}.`,
      "Al crear una cuenta o usar Gestaly aceptas estos términos y el Aviso de privacidad. Si usas Gestaly a nombre de un negocio, confirmas que tienes autorización para aceptarlos por ese negocio.",
    ],
  },
  {
    t: "El servicio",
    p: [
      "Gestaly incluye, según la versión vigente: agenda y página de reservas, cobro de servicios y productos, caja y cortes, comisiones y pagos al equipo, reportes, usuarios y permisos, y descargas de información.",
      "Mejoramos el sistema de forma continua. Podemos agregar, cambiar o retirar funciones; si retiramos una función importante de tu plan, te avisaremos con anticipación razonable.",
      "Los reportes, cálculos de comisiones, metas y sugerencias son herramientas de apoyo. No sustituyen la asesoría contable, fiscal o legal.",
    ],
  },
  {
    t: "Tu cuenta y tus usuarios",
    p: [
      "Eres responsable de los datos que registras, de mantener seguras las contraseñas y de los usuarios que das de alta en tu negocio, así como de los permisos que les asignas.",
      `Si sospechas que alguien entró a tu cuenta sin permiso, avísanos de inmediato a ${mail}.`,
    ],
  },
  {
    t: "Prueba gratis",
    p: [
      `Ofrecemos una prueba de ${site.trialDays} días sin tarjeta. Al terminar, para seguir usando Gestaly eliges un plan y lo pagas. Si no eliges uno, tu cuenta queda en pausa y tu información se conserva por un tiempo razonable para que puedas retomarla o descargarla.`,
    ],
  },
  {
    t: "Planes, precios y pagos",
    p: [
      "Los precios están en pesos mexicanos y no incluyen IVA, salvo que se indique otra cosa. El precio vigente es el que aparece en la página al momento de contratar.",
      "Los pagos se procesan con Stripe. Gestaly no guarda los datos completos de tu tarjeta.",
      "Los planes mensual y anual se renuevan solos al terminar cada periodo, con el mismo método de pago, hasta que los canceles.",
      "Si cambiamos el precio de tu plan, te avisaremos al menos 30 días antes. El cambio aplica a partir de tu siguiente renovación.",
      "Si un pago no se puede cobrar, te avisaremos y podremos pausar la cuenta hasta que se regularice.",
    ],
  },
  {
    t: "Cancelación",
    p: [
      "Puedes cancelar cuando quieras desde tu cuenta, sin llamadas ni penalizaciones. Tu plan sigue activo hasta el final del periodo que ya pagaste y después no se vuelve a cobrar.",
      "No hacemos reembolsos proporcionales por periodos ya iniciados, salvo cuando la ley lo exija o cuando el servicio no se haya prestado por causas atribuibles a Gestaly.",
      "Antes de cancelar puedes descargar tu información en Excel.",
    ],
  },
  {
    t: "Plan de por vida para fundadores",
    p: [
      `El plan de por vida es un pago único disponible solo para los primeros ${site.foundersSpots} negocios. Estas son sus condiciones:`,
      [
        "Te da acceso al plan que compraste, sin mensualidades, mientras Gestaly opere el servicio.",
        "Incluye las mejoras que se agreguen a ese plan.",
        "Servicios con costo por uso de terceros que se agreguen en el futuro (por ejemplo, mensajes enviados de forma automática a través de un proveedor) pueden cobrarse aparte, siempre como opción.",
        "Es para un negocio y no se puede revender ni transferir, salvo que traspases el negocio y nos avises.",
        "Si Gestaly dejara de operar, te avisaremos con al menos 90 días de anticipación para que descargues tu información.",
      ],
    ],
  },
  {
    t: "Cobros en línea a tus clientes",
    p: [
      "Si activas el pago en línea, tus clientes pagan a través de Stripe y el dinero llega a la cuenta que configures. Gestaly no es parte de esa venta: el servicio lo prestas tú.",
      "La comisión del procesador de pagos se cobra según la configuración de tu cuenta; en Gestaly la paga tu cliente al momento de pagar. Los pagos por transferencia llegan directo a tu cuenta bancaria.",
      "Eres responsable de tus precios, reembolsos a tus clientes, facturación e impuestos.",
    ],
  },
  {
    t: "Avisos por WhatsApp",
    p: [
      "Gestaly prepara mensajes de confirmación y recordatorio. Tú los envías desde tu propio WhatsApp. Eres responsable de contar con el permiso de tus clientes para escribirles y de cumplir las reglas de WhatsApp.",
    ],
  },
  {
    t: "Uso permitido",
    p: [
      "No puedes usar Gestaly para:",
      [
        "Actividades ilegales o que engañen a otras personas.",
        "Enviar mensajes no solicitados de forma masiva.",
        "Intentar entrar a cuentas o información de otros negocios.",
        "Copiar, revender o hacer ingeniería inversa del sistema.",
        "Afectar el funcionamiento del servicio o su seguridad.",
      ],
    ],
  },
  {
    t: "Tu información y la de tus clientes",
    p: [
      "La información de tu negocio es tuya. Puedes descargarla cuando quieras.",
      "Respecto de los datos de tus clientes y de tu equipo, tú eres el responsable y Gestaly los trata por tu cuenta, solo para prestarte el servicio. Debes informar a tus clientes cómo usas sus datos y contar con su consentimiento cuando la ley lo pida.",
      "Cómo tratamos los datos personales se explica en el Aviso de privacidad.",
    ],
  },
  {
    t: "Disponibilidad y respaldos",
    p: [
      "Hacemos lo razonable para que Gestaly esté disponible todo el tiempo y para respaldar la información. Puede haber interrupciones por mantenimiento, fallas de proveedores o causas fuera de nuestro control; procuraremos avisar las interrupciones programadas.",
    ],
  },
  {
    t: "Propiedad intelectual",
    p: [
      "El sistema, la marca Gestaly, el diseño y el código son de sus titulares. Con tu plan obtienes una licencia de uso no exclusiva e intransferible mientras tu cuenta esté activa.",
    ],
  },
  {
    t: "Responsabilidad",
    p: [
      "En la medida que la ley lo permita, Gestaly no responde por daños indirectos, pérdida de ganancias o de clientes derivados del uso del servicio. Nuestra responsabilidad total no excederá lo que pagaste por Gestaly en los 12 meses anteriores al hecho que la origine.",
      "Nada en estos términos limita los derechos que te otorga la Ley Federal de Protección al Consumidor cuando te sea aplicable.",
    ],
  },
  {
    t: "Suspensión",
    p: [
      "Podemos suspender o cancelar una cuenta que incumpla estos términos o que ponga en riesgo a otros usuarios o al servicio. Salvo casos graves o urgentes, te avisaremos antes y te daremos oportunidad de corregirlo y de descargar tu información.",
    ],
  },
  {
    t: "Cambios a estos términos",
    p: [
      "Podemos actualizar estos términos. Si el cambio es importante, te avisaremos por correo o dentro del sistema al menos 15 días antes de que aplique. Si no estás de acuerdo, puedes cancelar antes de esa fecha.",
    ],
  },
  {
    t: "Ley aplicable",
    p: [
      "Estos términos se rigen por las leyes de los Estados Unidos Mexicanos. Para cualquier controversia, las partes se someten a los tribunales competentes en México, sin perjuicio de la competencia de la Procuraduría Federal del Consumidor cuando corresponda.",
    ],
  },
  {
    t: "Contacto",
    p: [`Para dudas sobre estos términos, escríbenos a ${mail}.`],
  },
];

export default function Terminos() {
  return (
    <Legal
      titulo="Términos y condiciones"
      fecha="11 de diciembre de 2026"
      intro="Las reglas para usar Gestaly, escritas lo más claro posible. Léelas antes de contratar."
      secciones={S}
    />
  );
}
