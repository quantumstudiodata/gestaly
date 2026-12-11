import Link from "next/link";
import { Logotipo } from "@/components/brand";

export const metadata = {
  title: "Propuestas de landing | Gestaly",
  robots: { index: false },
};

const items = [
  [
    "a",
    "A. Editorial",
    "Tipografía grande, listas y una narrativa al hacer scroll: la pantalla de la app cambia con cada paso.",
  ],
  [
    "b",
    "B. Suave",
    "Degradado lavanda, teléfono al centro con avisos que flotan y siguen al cursor, módulos en pestañas.",
  ],
  [
    "c",
    "C. Configurador",
    "El visitante enciende los módulos que necesita y ve su plan, su precio y el menú de su app en vivo.",
  ],
  [
    "d",
    "D. Bloque",
    "Estilo suizo con retícula visible, logotipo gigante, números enormes y cinta de actividad en vivo.",
  ],
  [
    "e",
    "E. Recorrido",
    "Un capítulo por pantalla: Agenda, Cobro, Movimientos y Analítica, cada una grande y usable.",
  ],
  [
    "f",
    "F. Un día",
    "Al bajar avanza el reloj de 9:00 a 21:00 y la pantalla cambia según el momento del día.",
  ],
  [
    "g",
    "G. Demo en vivo",
    "El inicio es la app: el visitante agenda, cobra, revisa movimientos y analítica sin registrarse.",
  ],
  [
    "h",
    "H. Pantallas reales",
    "Corta, con el estilo de la app y sus pantallas reales en computadora y celular. Base de la página actual.",
  ],
  [
    "precios",
    "Precios: 3 diseños",
    "Interruptor, dos tarjetas o deslizador de personas.",
  ],
  [
    "portada",
    "Portada: 4 opciones",
    "Abanico de celulares, ventana con pestañas, del cliente a tu agenda o columnas en movimiento.",
  ],
  [
    "distinto",
    "Lo que lo hace distinto: 11 opciones sin imágenes",
    "Marquesinas, frase gigante, antes y después, números, índice, chat, palabra que cambia, bento, tarjetas que se voltean, texto que se ilumina y carrusel.",
  ],
  [
    "anterior",
    "Anterior",
    "La primera versión: recorrido con 4 pestañas, módulos, calculadora y precios.",
  ],
];

export default function Propuestas() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <Logotipo className="h-5 w-auto" />
      <h1 className="mt-10 text-4xl font-semibold tracking-tight">
        Propuestas de landing
      </h1>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {items.map(([id, t, d]) => (
          <li key={t}>
            <Link
              href={`/propuestas/${id}`}
              className="flex items-center justify-between gap-6 py-5 hover:bg-surface"
            >
              <span>
                <span className="block text-lg font-semibold">{t}</span>
                <span className="text-ink-soft">{d}</span>
              </span>
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
