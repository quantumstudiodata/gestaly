# DESIGN.md

Dirección visual de Gestaly. La landing usa el mismo estilo que la app ("Espejo").

## Idea

Cristal translúcido sobre gris azulado: una etiqueta pequeña arriba, el dato grande y una frase que lo explica abajo. La landing debe verse como el sistema por dentro.

Sin fotos de stock. El producto se muestra con capturas reales de la app con datos de ejemplo (`public/app/`, `d-*` computadora y `m-*` celular).

## Marca

- Logotipo e isotipo en `public/brand/` y como componente en `src/components/brand.tsx`. Originales en `docs/brand/`.
- Logo en negro. La G (isotipo) nunca va junto al logotipo: solo va sola.

## Color

Variables en `src/app/espejo.css`, dentro de `.espejo`. Son las mismas de la app.

| Rol | Valor | Uso |
|---|---|---|
| Fondo | `#E4E9EE` con manchas `#A9B8C5` y blanco | Página |
| Cristal | `rgba(255,255,255,.62)`, borde `rgba(255,255,255,.82)`, blur 18px | Paneles (`.glass`) |
| Tinta | `#13171C` | Texto, botones, logo |
| Texto secundario | `#56616C` | `.muted` |
| Etiquetas | `#7D8893` | `.lab`, `.faint` |
| Acento | `#4B6274` | Viñetas, enlaces, barras |
| Gris del título | `#6B7B8C` | Parte apagada de los títulos |
| Oscuro | degradado `#2B3138` a `#13171C` | Pestaña activa y plan recomendado |

Sin morado, sin verde y sin degradados de color.

## Tipografía

- Texto y títulos: **Instrument Sans** (títulos en 600, tracking negativo).
- Cifras y precios: **Big Shoulders** 800.
- Etiquetas: **IBM Plex Mono** 500, 11px, mayúsculas, espaciado .14em.

## Componentes

- Botón principal `.bt`: negro, pastilla, con círculo blanco y flecha. Secundario `.bt.sec`: blanco con borde.
- Pestañas `.nav`: panel de cristal; la activa en oscuro, o en blanco con `.claro`.

## Reglas de texto

- Sin "·" ni guiones largos.
- No inventar precios, testimonios ni cifras. Lo de ejemplo se marca como ejemplo.
