# DESIGN.md

Dirección visual de Gestaly.

## Idea

Gestaly es tecnología para negocios de oficio. El sitio es blanco, limpio e interactivo, con el logo en negro y un acento morado eléctrico. Sin verde.

Sin fotos de stock. El producto se muestra con piezas de la app hechas en código, y se pueden usar.

## Marca

- Logotipo e isotipo en `public/brand/` y como componente en `src/components/brand.tsx`. Originales en `docs/brand/`.
- Logo en negro sobre blanco.

## Color

Solo modo claro. Variables en `src/app/globals.css`.

| Rol | Valor | Uso |
|---|---|---|
| `bg` | `#FFFFFF` | Fondo |
| `surface` | `#F6F7F7` | Bandas y tarjetas |
| `ink` | `#0B0C0D` | Texto, botón principal, logo |
| `ink-soft` | `#565E66` | Texto secundario |
| `ink-faint` | `#8A9199` | Etiquetas |
| `accent` | `#7C5CFF` | Acento morado: detalles, gráficas, brillos |
| `accent-strong` | `#5B3BE6` | Texto morado sobre blanco |
| `lime` | `#C6F36B` | Solo insignias (NUEVO, Fundadores) |
| ámbar | Tailwind amber | Solo alertas de dinero (faltante de caja) |

Degradado de marca: morado a fucsia (`#5B3BE6` a `#D946EF`), solo en palabras clave.

Botón principal: negro. Botón secundario: blanco con borde.

## Tipografía

- Texto y títulos: **Geist**. Títulos en 600 con tracking negativo.
- Datos, etiquetas y precios técnicos: **Geist Mono**.

## Interacción

- Recorrido del producto con 4 pestañas que se pueden usar: Reservas, Cobro, Corte de caja (repartir, contar, cerrar con ticket) y Analítica.
- Tarjetas con brillo que sigue al cursor.
- Calculadora de citas perdidas con datos que pone el visitante.
- Precios con selector mensual, anual y de por vida, con números animados.
- Apariciones al hacer scroll, línea de pasos que se llena, barras que crecen.
- Todo respeta `prefers-reduced-motion`.

## Texto

- Español de México, tuteo, frases cortas.
- Sin separadores decorativos como el punto medio ni rayas largas.
- No se inventan cifras, testimonios ni frases de clientes.
