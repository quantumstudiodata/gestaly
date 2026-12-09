# Qué puede ofrecer Gestaly

Análisis del sistema de Crabs Barbería (repositorio `quantumstudiodata/crabsbarbershop`, diciembre 2026). Todo lo que se lista aquí existe en el código; lo que no existe está marcado aparte.

## Módulos que ya existen

### 1. Cobro
- Servicios y productos por categoría, quién atendió, folio automático.
- Descuentos con motivo y límite; arriba del límite pide autorización.
- Promociones: precio especial, descuento fijo, porcentaje, paquete y por horario. Automáticas o con código, en caja y en línea, con límite de usos.
- Propina aparte, pago dividido.
- Efectivo, transferencia, tarjeta y QR de Stripe.
- Cancelar o modificar ventas con motivo, sin borrar nada.

### 2. Caja y cortes
- Apertura con fondo, caja compartida o una por persona.
- Movimientos: gastos de la caja, entradas, retiros, depósitos al negocio, pagos al equipo.
- Corte en 3 pasos (repartir, contar, cerrar) con folio, ticket y PDF.
- Diferencias con explicación obligatoria arriba de un límite.
- Correcciones del corte sin alterar el original. Pendiente de depositar.

### 3. Equipo y comisiones
- Comisión por porcentaje, monto fijo por servicio, renta de silla, sueldo, o sueldo más porcentaje.
- Comisiones automáticas por venta, pagos y pendientes, faltantes de caja.
- Descanso rotativo, meta diaria por persona, ficha del mes, reseñas por persona.

### 4. Citas y reservas
- Agenda en línea del tiempo, semana y lista. Bloqueo de horarios. Nueva cita paso a paso.
- Página pública de reservas por negocio, sin cuenta del cliente.
- Pago en línea con Stripe (la comisión la paga el cliente) o transferencia con comprobante.
- Anticipación mínima, reagendar desde un enlace.
- Avisos de confirmación y recordatorio: se preparan solos y se mandan por WhatsApp con un toque (no salen en automático).

### 5. Analítica y finanzas
- Resumen con meta del mes, ventas, gastos, equipo y cortes.
- Finanzas: ganancia real después de comisiones, sueldos y gastos.
- Meta del mes que calcula cuánto vender por día y por persona.
- Ideas: con 8 semanas de ventas detecta horarios flojos y llenos, y avisa fechas comerciales.
- Libreta para el contador con descargas a Excel.

### 6. Control y seguridad
- Puestos: Titular, Administrador, Encargada, Profesional, Contador, Recepcionista y puestos a la medida, con permisos por persona.
- Historial que no se puede alterar.
- Notificaciones por rol, encuesta de servicio y reseñas.
- Se instala como app en celular, tableta y computadora. Guía de primer uso por puesto.
- Ya es multi-negocio, con centro de soporte de plataforma.

## Lo que NO existe todavía

| Tema | Estado | Qué hacer con la página |
|---|---|---|
| Varias sucursales | No existe | Quitar el plan Sucursales. Ofrecer "Equipo grande" por número de personas. |
| Recordatorios automáticos | Se mandan por WhatsApp con un toque | Decir "listos para enviar por WhatsApp en un toque". Automático requiere la API de WhatsApp (costo por mensaje). |
| Importar clientes desde Excel | No encontré la función | No prometerlo hasta construirlo. |
| Base de clientes aparte | Los clientes viven en Citas y Reseñas | Hablar de historial de citas y reseñas, no de CRM. |
| Inventario de productos | No existe | No mencionarlo. |
| Facturación (CFDI) | No existe | No mencionarlo. |

## Planes propuestos según lo que busca cada negocio

| Plan | Para quién | Incluye |
|---|---|---|
| **Agenda** | Quien trabaja con cita: independientes, uñas, pestañas, spas | Citas y agenda, página de reservas, pago en línea o transferencia, avisos por WhatsApp, reseñas |
| **Caja** | Negocios que agendan y cobran en el local | Todo lo de Agenda, más cobro, promociones, caja y cortes, ventas, Libreta para el contador |
| **Completo** | Negocios con equipo que quieren todo | Agenda + Caja + Equipo y comisiones, Analítica y finanzas, metas, Ideas, puestos y permisos |

Precios en MXN al mes, más IVA. Anual = 10 mensualidades.

| Plan | Solo yo (1 persona) | Equipo (hasta 6) | Equipo grande (7 o más) |
|---|---|---|---|
| Agenda | $199 | $449 | $790 |
| Caja | $299 | $649 | $990 |
| Completo | $399 | $849 | $1,290 |

De por vida (fundadores, primeros 100, unos 2.5 años del plan anual):

| Plan | Solo yo | Equipo |
|---|---|---|
| Agenda | $4,990 | $10,990 |
| Caja | $7,490 | $15,990 |
| Completo | $9,990 | $20,990 |

Equipo grande no se ofrece de por vida.

Por qué así:
- Completo con equipo ($849) cuesta menos que AgendaPro Premium ($1,200 a $1,500) y trae caja, comisiones y finanzas, que es donde AgendaPro y Booksy son débiles.
- Agenda solo ($199) queda abajo de todos para entrar fácil.
- Caja es el diferenciador: casi nadie en el mercado hace cortes de caja y comisiones bien hechos.

## Lo que más vende (diferenciadores reales)

1. Corte de caja en 3 pasos que cuadra solo, con ticket.
2. Comisiones automáticas con cualquier esquema de pago al equipo.
3. Cuánto le queda de verdad al negocio después de comisiones, sueldos y gastos.
4. Meta del mes convertida en meta diaria por persona.
5. Ideas: horarios flojos detectados con tus propias ventas.
6. Nada se borra: todo cambio queda en el historial.
