# DESIGN.md

Dirección visual de Gestaly.

## Idea

Gestaly se debe sentir ordenado y confiable, como una barbería bien llevada. Nada del negro con morado típico de las apps de agenda. El fondo es cálido, color piedra; el color principal es verde petróleo; el ámbar aparece poco, como un detalle del oficio.

Sin fotos de stock. El producto se muestra con maquetas de la app hechas en código (agenda, recordatorio, ficha de cliente, reporte).

## Color

Variables en `src/app/globals.css`. El modo oscuro se activa solo con `prefers-color-scheme`.

| Rol | Claro | Oscuro | Uso |
|---|---|---|---|
| `bg` | `#F4F0E8` | `#141312` | Fondo de página |
| `surface` | `#FBF9F5` | `#1D1C1A` | Tarjetas, maquetas |
| `muted` | `#EAE4D8` | `#26241F` | Bandas, fondos secundarios |
| `ink` | `#1E1B17` | `#EDE8DF` | Texto principal |
| `ink-soft` | `#5C554B` | `#A69E92` | Texto secundario |
| `line` | `#DDD5C6` | `#34312C` | Bordes |
| `primary` | `#0E5459` | `#5DB3B3` | Botones, enlaces, marca |
| `primary-ink` | `#FFFFFF` | `#0B2526` | Texto sobre primario |
| `primary-soft` | `#D7E6E3` | `#173536` | Fondos de acento |
| `amber` | `#C9822B` | `#E2A458` | Solo para resaltar (una palabra, un punto, un dato) |

Regla 60 30 10: piedra domina, verde petróleo estructura, ámbar casi nunca.

## Tipografía

- Títulos: **Bricolage Grotesque**, peso 600 a 700, interlineado apretado.
- Texto: **Geist**, 400 y 500.
- Escala: 14, 16, 18, 20, 24, 32, 44, 60 px.
- Líneas de texto de máximo 65 caracteres.

## Forma

- Radio: 10 px en controles, 16 px en tarjetas, 24 px en maquetas.
- Bordes de 1 px antes que sombras. Sombra suave solo en maquetas.
- Espaciado en múltiplos de 4.

## Texto

- Español de México, tuteo, frases cortas.
- Sin separadores decorativos como el punto medio ni rayas largas.
- No se inventan cifras, testimonios ni frases de clientes.

## Movimiento

Mínimo. Transiciones de 150 a 200 ms en hover y en el acordeón de preguntas. Se respeta `prefers-reduced-motion`.
