# DESIGN.md

Dirección visual de Gestaly.

## Idea

Gestaly es tecnología para negocios de oficio. El sitio se siente moderno, rápido e interactivo: oscuro, con un acento turquesa eléctrico que sale del logo y un toque lima para lo que se quiere resaltar. Nada de morado.

Sin fotos de stock. El producto se muestra con piezas de la app hechas en código, y varias se pueden usar.

## Marca

- Logotipo e isotipo en `public/brand/` y como componente en `src/components/brand.tsx`.
- Originales en `docs/brand/`.
- El isotipo va en turquesa sobre fondo oscuro; el logotipo en blanco.

## Color

Solo modo oscuro. Variables en `src/app/globals.css`.

| Rol | Valor | Uso |
|---|---|---|
| `bg` | `#08090A` | Fondo |
| `surface` | `#0F1113` | Tarjetas |
| `surface-2` | `#15181B` | Tarjeta destacada, avisos |
| `ink` | `#F2F4F5` | Texto principal |
| `ink-soft` | `#9AA2AA` | Texto secundario |
| `ink-faint` | `#5D656D` | Etiquetas, notas |
| `line` | blanco al 8% | Bordes |
| `accent` | `#2DE1C2` | Botones, marca, estados activos |
| `lime` | `#C6F36B` | Resaltar (oferta, cifras, degradados) |

Degradado de marca: turquesa a lima, solo en palabras clave y gráficas.

## Tipografía

- Texto y títulos: **Geist**. Títulos en 600 con tracking negativo.
- Datos, etiquetas y precios técnicos: **Geist Mono**, en mayúsculas pequeñas para etiquetas.

## Interacción

- Hero con demo de reserva funcional: el visitante elige servicio, profesional y hora, y la cita aparece en la agenda con su aviso de recordatorio.
- Tarjetas con brillo que sigue al cursor.
- Calculadora de citas perdidas con datos que pone el visitante.
- Precios con selector mensual, anual y de por vida, con números animados.
- Apariciones al hacer scroll, línea de pasos que se llena, barras que crecen.
- Todo respeta `prefers-reduced-motion`.

## Texto

- Español de México, tuteo, frases cortas.
- Sin separadores decorativos como el punto medio ni rayas largas.
- No se inventan cifras, testimonios ni frases de clientes.
