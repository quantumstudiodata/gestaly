# Precios de Gestaly

Análisis de mercado (diciembre 2026) y la propuesta de precios que usa el landing.

## Competencia en México

| Producto | Precio de entrada | Cómo escala | Prueba gratis | Notas |
|---|---|---|---|---|
| AgendaPro | $299 MXN + IVA (1 profesional) | Básico desde $550, Premium $1,200 a $1,500, Pro desde $4,500 | Sí | Sin plan gratis. Cobra comisión en pagos con tarjeta. |
| Booksy Biz | $429 MXN al mes (1 profesional) | $100 MXN por profesional extra | Sí | Comisión del 30% en la primera visita de clientes que llegan por su marketplace (Boost). |
| Fresha | USD 19.95 (Solo) | USD 14.95 por profesional | 7 días | Cobra extras por módulos (Insights) y por clientes nuevos del marketplace. |
| Nivel Citas | Gratis limitado | Pro $299 MXN + IVA | Plan gratis | Gratis solo 1 profesional, 5 servicios, 30 clientes. |
| Barbier | $499 MXN al mes | Por plan | 14 días | Enfocado en barberías. |
| Reservio | $180 a $350 MXN | Por plan | Plan gratis | Fuentes no coinciden. |
| Square Citas | Gratis 1 usuario | Equipos desde $700 MXN | Plan gratis | Comisiones por pago. |

Fuentes: Medesk, Turnito, Capterra, GetApp, Slotcut, GlossGenius, Comparasoftware (precios "desde", varios sin IVA; conviene revalidarlos antes de lanzar).

## Lo que vemos

1. El precio de entrada para 1 profesional está entre $299 y $499 MXN.
2. Para un local de 3 a 5 profesionales se paga entre $550 y $900 MXN al mes. Con Booksy, 4 profesionales salen en unos $729 MXN.
3. Las quejas más comunes son las comisiones escondidas (marketplace, pagos) y el cobro por profesional, que castiga a los negocios que crecen.
4. La prueba gratis más común es de 7 a 14 días.

## Propuesta

Precio plano por plan, sin comisiones por cliente ni por reserva. Precios en MXN, más IVA, cobrados con Stripe.

| Plan | Mensual | Anual (2 meses gratis) | Incluye |
|---|---|---|---|
| Independiente | $249 | $2,490 al año ($207.50 al mes) | 1 profesional, 1 sucursal |
| Negocio | $649 | $6,490 al año ($540.83 al mes) | Hasta 6 profesionales, 1 sucursal |
| Sucursales | $1,490 | $14,900 al año ($1,241.67 al mes) | Hasta 3 sucursales, profesionales ilimitados. Sucursal extra $390 al mes |

Por qué así:

- **Independiente $249**: abajo de AgendaPro ($299) y Booksy ($429), para ganar al barbero que trabaja solo y hoy agenda por WhatsApp.
- **Negocio $649 con 6 profesionales**: un local típico tiene de 3 a 6 sillas. Con Booksy, 6 profesionales cuestan unos $929. Precio plano para que contratar a alguien no suba la cuenta.
- **Sucursales $1,490**: muy por debajo del Pro de AgendaPro ($4,500) y con margen para soporte dedicado.
- **Anual con 2 meses gratis**: es lo estándar y mejora el flujo de caja.

Prueba gratis: **14 días, sin tarjeta**. Igual a Barbier y el doble que Fresha; quitar la tarjeta baja la fricción para un público que desconfía de los cobros automáticos.

Pago: todos los métodos que Stripe tenga disponibles en México para suscripciones (tarjeta de crédito y débito como base). OXXO y SPEI en Stripe funcionan por pago puntual, no como cobro recurrente automático; se pueden habilitar para el plan anual al integrar Stripe. Se puede cancelar cuando quieras.

## Plan de por vida (fundadores)

Pago único, solo para los primeros 100 negocios. Precio de unos 2.5 años del plan anual, que es lo que suele durar un cliente de este tipo de software.

| Plan | Pago único |
|---|---|
| Independiente | $5,990 |
| Negocio | $14,990 |
| Sucursales | No disponible |

Condiciones para los términos: "de por vida" es mientras Gestaly exista; incluye el plan como está; funciones premium futuras o servicios con costo por uso (como mensajes de WhatsApp) pueden cobrarse aparte; no es transferible.

Los precios viven en `src/lib/site.ts`, así que cambiarlos es editar un solo archivo.

## Actualización: planes por módulo (vigente)

Reemplaza las tablas de arriba. Detalle y justificación en `OFERTA.md`.

| Plan | Incluye | Solo yo | Mi equipo (hasta 6) | Equipo grande (7+) |
|---|---|---|---|---|
| Agenda | Citas, reservas, pago en línea, avisos por WhatsApp | $199 | $449 | $790 |
| Caja | Agenda + cobro, promociones, caja y cortes, libreta del contador | $299 | $649 | $990 |
| Completo | Caja + comisiones, finanzas, metas, Ideas, puestos | $399 | $849 | $1,290 |

De por vida: Agenda $4,990 / $10,990, Caja $7,490 / $15,990, Completo $9,990 / $20,990 (Solo yo / Mi equipo). Equipo grande no.

## Actualización 11 de diciembre de 2026: dos planes con todo incluido (vigente)

Reemplaza los planes por módulo. Motivo: tres planes por tres tamaños eran 9 precios; confundía. Ahora la única diferencia es cuántas personas usan el sistema.

| Plan | Para quién | Mensual | Anual (10 meses) | De por vida (primeros 100) |
|---|---|---|---|---|
| Independiente | 1 persona | $199 | $1,990 | $3,990 |
| Negocio | Equipo sin límite, 1 sucursal | $499 | $4,990 | $9,990 |

Precios en MXN más IVA. De por vida = 2 años del plan anual.

### Competencia (precios publicados, 11 de diciembre de 2026, antes de impuestos)

| Marca | Precio | Cómo escala | Lo que cobra aparte |
|---|---|---|---|
| Booksy (biz.booksy.com/es-mx/precios) | $499 al mes | $100 por persona extra | Procesamiento de pagos |
| AgendaPro (agendapro.com/mx/planes) | Individual $299, Básico $550, Premium $1,500, Pro $4,500 + IVA | Selector de 2 a 20 profesionales; comisiones no incluidas en Individual | WhatsApp desde $100 por 50 mensajes; terminal $250 al mes |
| Fresha (fresha.com/pricing) | US$19.95 solo | US$14.95 por persona | 20% por cliente nuevo del directorio (mínimo US$6); módulos extra |

### Por qué gana

- Con 1 persona: $199 contra $299 (AgendaPro) y $499 (Booksy).
- Con 6 personas: $499 contra $999 (Booksy), desde $550 (AgendaPro Básico, sube por profesional) y unos US$90 (Fresha).
- Todo incluido: caja, corte, comisiones y reportes que en otros están en planes caros o no existen.
- Sin costo por mensaje de WhatsApp (se mandan desde el número del negocio) y sin comisión por cliente nuevo.

Los precios de la competencia viven en `src/lib/oferta.ts` y se muestran con fecha y fuente en el comparador. Revisarlos antes de cada cambio.
