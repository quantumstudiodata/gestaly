# Estudio: cómo se paga en cada rubro y cómo debería organizarlo Gestaly

Fecha: 17 de diciembre de 2026

## 1. En corto

- Todos los rubros usan las mismas 6 formas de pago. Lo que cambia entre rubros es el porcentaje típico y la forma que más se usa. Por eso conviene **una sola estructura configurable**, con valores sugeridos según el rubro, y no módulos por rubro.
- Gestaly ya cubre buena parte. Tiene comisión general y por servicio, pago fijo por servicio, sueldo, sueldo más comisión, renta de silla, propinas para quien atiende y anticipos. Todo es por sucursal, porque cada sucursal es un negocio completo.
- Lo que falta, por orden de importancia:
  1. **Unificar** las dos formas de pago que hoy conviven: la de quien atiende y la de quien no atiende.
  2. Hacer la **renta un ingreso con vencimientos y adeudos**.
  3. Agregar la modalidad **Independiente**.
  4. Agregar **productos** (venta, comisión por producto y uso en servicios).
  5. Agregar el rubro **Tatuajes**.
  6. Después: bonos, servicios compartidos y artistas invitados.
- Detalle importante: los Términos ya dicen que Gestaly cobra "servicios y productos", pero **hoy no existe la venta de productos**. Hay que construirla o ajustar el texto.

## 2. Cómo se paga en cada rubro

Las cifras son rangos orientativos. Salen de bolsas de trabajo en México y de guías de software para salones (Vagaro, Zenoti, Square, AgendaPro). No hay un estudio oficial mexicano por rubro, así que son para sugerir valores iniciales, no para imponerlos.

| Rubro | Forma más común | Rango típico | También se usa | Particularidades |
|---|---|---|---|---|
| Barbería | Comisión por servicio | 40 a 60 % | Renta de silla, sueldo más comisión, comisión distinta por servicio | Mucho efectivo y propina. La renta de silla es frecuente en barberías grandes. |
| Estilismo y color (salón) | Sueldo base más comisión | Base mensual más 30 a 50 % | Comisión sola, renta de silla | Al color suele **restarse el costo del tinte** antes de la comisión. Venden mucho producto. |
| Manicura y pedicura | Sueldo base más comisión | Base de 9,500 a 16,000 al mes más comisión (anuncios en CDMX) | Comisión por servicio, pago fijo por servicio | Porcentaje distinto por servicio (por ejemplo acrílico 40 % y manicure 50 %). Gasto alto de material. |
| Pestañas y cejas | Comisión o renta de cabina | 40 a 60 % | Pago fijo por aplicación (por ejemplo $100 por juego) | Mucha lashista independiente que renta cabina. Retoques con precio propio. |
| Faciales y cosmetología | Sueldo más comisión | Base más 10 a 30 % | Pago por servicio | Paquetes de sesiones y productos de casa (venta alta). |
| Masajes y spa | Pago fijo por servicio o por hora | Monto por masaje o por hora | Sueldo más comisión | Servicios compartidos: masaje en pareja, dos terapeutas en un servicio. |
| Maquillaje | Pago por servicio o independiente | Monto por evento | Renta de espacio | Servicios a domicilio, anticipos altos y eventos. |
| Depilación | Sueldo más comisión | Base más porcentaje | Pago por servicio | Paquetes de sesiones. |
| Tatuajes (**no existe hoy en Gestaly**) | Comisión al artista | 40 a 60 % (artistas nuevos de 40 a 45 %) | Renta de estación, artistas invitados | Anticipo obligatorio, citas largas en varias sesiones y venta de aftercare. |
| Independiente | Se queda con todo | 100 % | Paga renta a un local | Sus servicios, su agenda, sus cobros y sus clientes. |

**Productos y su comisión:** lo habitual es del **10 al 15 % de comisión por producto**, más bajo que en servicios porque el producto tiene costo. Algunos negocios le pagan a quien recomienda y vende, otros meten todo en un bono de equipo y otros no pagan comisión por producto.

## 3. Lo que Gestaly ya tiene

| Necesidad | Hoy en Gestaly | Estado |
|---|---|---|
| Comisión por servicio | Regla de porcentaje por persona | Ya existe |
| Comisión distinta por servicio | Regla por persona y servicio, y comisión especial por servicio | Ya existe |
| Comisión sobre el precio final (después de descuentos) | Así se calcula. La propina nunca cuenta. | Ya existe (sin opción para cambiarlo) |
| Pago fijo por servicio | Regla fija por servicio | Ya existe |
| Sueldo fijo, semanal, quincenal o mensual | Regla de sueldo y su periodo | Ya existe |
| Sueldo más comisión | Regla mixta | Ya existe |
| Renta de silla | Regla de renta. Lo cobrado es de la persona y la renta se registra como pago tipo renta. | Existe a medias: sin vencimientos ni adeudos, y no aparece como ingreso del negocio |
| Pago por hora o por día | Solo para quien no atiende (recepción, limpieza) | Separado, en otra tabla |
| Propinas | Van completas a quien atendió | Ya existe (sin opción de repartirlas) |
| Anticipos | Con Stripe al reservar | Ya existe |
| Forma de pago distinta por sucursal | Cada sucursal tiene sus reglas | Ya existe |
| Modalidad Independiente | No existe | Falta |
| Venta de productos | No existe | Falta |
| Comisión por producto | No existe | Falta |
| Costo de material por servicio | No existe | Falta |
| Bonos por meta | Hay metas del negocio, pero no bonos para el equipo | Falta |
| Servicios compartidos | Un servicio solo tiene una persona | Falta |
| Artistas invitados | No existe | Falta |
| Rubro Tatuajes | No existe | Falta |

**El problema de fondo:** hoy hay **dos sistemas de pago paralelos**:

1. Las reglas de comisión, para quien atiende: porcentaje, fijo, renta, sueldo y mixto.
2. Las remuneraciones, para quien no atiende: sueldo, hora, día, comisión, mixto y trabajo.

Por eso la recepcionista y la estilista se configuran en lugares distintos y con nombres distintos. Esa es la primera pieza que hay que ordenar.

## 4. La propuesta: tres capas separadas

Coincido con la idea del documento. Hay que separar tres cosas que hoy están mezcladas.

| Capa | Pregunta | En Gestaly |
|---|---|---|
| 1. Quién hace el trabajo | ¿Quién atendió o vendió? | Cada renglón de la venta (servicio o producto) guarda a la persona. Si el servicio es compartido, a varias personas con su parte. |
| 2. Cómo se reparte el dinero | ¿Cuánto le toca a cada quien? | Un **acuerdo de pago** por persona y sucursal. Se copia en cada venta, como hoy, para que cambiarlo no altere el pasado. |
| 3. Cómo se registra | ¿Qué tipo de movimiento es? | Venta de servicio, venta de producto, comisión por pagar, sueldo, **renta por cobrar (ingreso)** y gasto. |

### 4.1 Un solo "acuerdo de pago" por persona y sucursal

Al agregar o editar a alguien, el titular elige **cómo trabaja esa persona aquí**. Son 6 modalidades:

| Modalidad | Qué se configura | Qué genera |
|---|---|---|
| Comisión por servicio | Porcentaje general, porcentaje por servicio, base de cálculo y periodicidad de pago | Comisión por pagar en cada servicio |
| Sueldo fijo | Monto y periodo (semana, quincena o mes). Variante por hora o por día. | Sueldo por pagar en cada periodo |
| Sueldo más comisión | Base, porcentaje y qué servicios generan comisión | Las dos cosas |
| Pago por servicio | Monto general y monto por servicio | Pago por pagar en cada servicio |
| Renta de espacio | Monto, periodo (día, semana o mes) y día de vencimiento | **Renta por cobrar**: un ingreso, nunca nómina |
| Independiente | Si paga renta o una cuota por usar el lugar | Sus ventas son suyas. El negocio solo registra la cuota. |

Cuatro reglas que valen para todas las modalidades:

- **Propinas:**
  - 100 % para quien atendió (lo de hoy).
  - Repartidas entre quienes atendieron.
  - Del negocio.
- **Productos:**
  - Sin comisión (por omisión).
  - Porcentaje general.
  - Porcentaje por producto.
- **Base de la comisión:**
  - Precio final después de descuentos (lo de hoy).
  - Opcional: restar antes el costo de material, como se hace con el tinte en los salones.
- **Bonos (fase 3):** un monto si la persona llega a su meta del mes.

### 4.2 Por qué así

- El ejemplo del salón funciona tal cual:

  | Persona | Puesto | Modalidad |
  |---|---|---|
  | Ana | Estilista | Comisión |
  | Mariana | Lashista | Renta de cabina |
  | Sofía | Manicurista | Sueldo más comisión |
  | Laura | Recepcionista | Sueldo fijo |

  Las cuatro conviven en el mismo negocio y cada una genera movimientos distintos.
- Una persona en dos sucursales puede tener modalidades distintas, porque el acuerdo es por sucursal.
- La renta deja de "esconderse" como un pago al equipo. Aparece en Reportes como ingreso, con quién debe y desde cuándo.

## 5. Productos: tres operaciones distintas

| Operación | Ejemplo | Cómo se registra |
|---|---|---|
| Vender un servicio | Manicure | Venta de servicio y comisión según el acuerdo |
| Vender un producto | Aceite para cutícula | Venta de producto, comisión por producto (si hay) y baja el inventario |
| Usar producto en un servicio | Tinte en un color | Costo de material del servicio: puede bajar el inventario y restarse antes de la comisión |

Lo mínimo para empezar (fase 2):

- **Catálogo de productos:** nombre, precio, costo, categoría y, opcionalmente, cuántos hay.
- **En Cobro:** agregar productos junto a los servicios, en la misma venta y el mismo ticket.
- **Comisión por producto:** el porcentaje general de la persona, o un porcentaje propio por producto.
- **Reportes:** ventas de servicios y de productos por separado, y cuánto deja cada uno.

Se puede dejar para después: el inventario con alertas de existencia baja y el consumo de material por servicio.

### Productos sugeridos al registrarse, según el rubro

| Rubro | Categorías que se proponen |
|---|---|
| Barbería | Ceras y pomadas, cuidado de barba, shampoo, lociones |
| Estilismo y color | Tratamientos, shampoo y acondicionador, protectores térmicos |
| Manicura | Cuidado de cutícula, cremas, esmaltes, kits |
| Pestañas y cejas | Sérums, espumas limpiadoras, cepillos, kits de cuidado |
| Faciales y spa | Cremas, aceites, exfoliantes, mascarillas |
| Tatuajes | Cremas cicatrizantes, jabones, bálsamos |

## 6. Valores sugeridos según el rubro (se pueden cambiar)

Al registrarse, Gestaly ya propone servicios y reglas para reservar según el rubro. Haría lo mismo con la forma de pago:

| Rubro | Modalidad sugerida | Valor inicial | Productos |
|---|---|---|---|
| Barbería | Comisión por servicio | 50 % | Sin comisión |
| Estilismo y color | Sueldo más comisión | 40 %, base por definir | 10 % |
| Manicura | Sueldo más comisión | 40 % | 10 % |
| Pestañas y cejas | Comisión por servicio | 50 % | 10 % |
| Faciales | Sueldo más comisión | 20 % | 10 % |
| Masajes y spa | Pago por servicio | Monto por definir | 10 % |
| Maquillaje | Pago por servicio | Monto por definir | Sin comisión |
| Depilación | Sueldo más comisión | 20 % | Sin comisión |
| Tatuajes | Comisión por servicio | 50 % | 10 % |

Para recepción, limpieza o administración se sugiere sueldo fijo.

## 7. Fases

**Fase 1. Ordenar lo que existe** (sin cambiar cómo se cobra)
1. Juntar las dos formas de pago en un solo **acuerdo de pago** con las 6 modalidades, en Agregar persona y Editar configuración, por sucursal. Las reglas actuales se convierten solas a la modalidad equivalente.
2. **Renta de espacio** con periodo diario, semanal o mensual, día de vencimiento, adeudos, botón de registrar pago y aparición en Reportes como ingreso.
3. Modalidad **Independiente**.
4. Rubro **Tatuajes** (servicios sugeridos, reglas para reservar y anticipo sugerido).
5. Valores sugeridos de pago según el rubro.
6. Opciones de propina: para quien atendió, repartida o del negocio.

**Fase 2. Productos**
1. Catálogo de productos en el panel (Configuración, Lo que ofreces).
2. Productos en Cobro y en el ticket.
3. Comisión por producto (general y por producto).
4. Reportes de servicios y productos por separado.

**Fase 3. Para negocios más grandes**
1. Bonos por meta individual o de equipo.
2. Servicios compartidos (dos o más personas en un servicio, con su parte).
3. Artistas invitados (persona temporal con fecha de inicio y fin, sin usuario fijo).
4. Costo de material por servicio y descuento antes de la comisión.
5. Inventario con existencias y alertas.

## 8. Lo que necesito que decidas

1. ¿Empezamos por la **Fase 1** completa y después Productos, o prefieres **Productos primero** porque los Términos ya lo prometen?
2. ¿Agrego el rubro **Tatuajes** ahora? Implica revisar textos de la landing y de la oferta, que hoy hablan de belleza.
3. **Renta de espacio:** ¿el adeudo debe bloquear algo (por ejemplo, avisar al cobrar) o solo mostrarse en Reportes?
4. **Independiente dentro de un negocio:** ¿sus ventas deben entrar a la caja del negocio (y luego se le entregan) o llevar una caja aparte?

Nota: esto organiza la información para administrar el negocio. No es asesoría laboral ni fiscal. En México, la diferencia entre persona empleada, comisionista y quien renta un espacio tiene efectos legales que conviene revisar con contabilidad.

## Fuentes

- [Ofertas de manicurista con sueldo más comisiones, Computrabajo México](https://mx.computrabajo.com/ofertas-de-trabajo/oferta-de-trabajo-de-manicurista-manicurista-con-conocimiento-en-aplicacion-de-gel-en-naucalpan-de-juarez-ac7c8ad2a5a5a09f61373e686dcf3405)
- [Empleos de manicurista, Indeed México](https://mx.indeed.com/manicurista-jobs?fromage=2)
- [Rentabilidad de un estudio de tatuajes (comisión de 40 a 60 % y renta de cabina)](https://modelosdeplandenegocios.com/blogs/news/rentabilidad-salon-tatuajes)
- [Ocupación: maquillistas, manicuristas, pedicuristas y tatuadores, Data México](https://www.economia.gob.mx/datamexico/es/profile/occupation/maquillistas-manicuristas-pedicuristas-y-tatuadores)
- [Commission vs booth rental, Vagaro](https://www.vagaro.com/learn/salon-commission-vs-booth-rental-guide)
- [Nail salon commission structure, Vagaro](https://www.vagaro.com/en-au/learn/nail-salon-commission-structure)
- [Lash artist booth rental vs commission, Plapro](https://www.plapro.com/blogs/news/lash-artist-booth-rental-vs-commission)
- [Booth rent vs commission, Zenoti](https://www.zenoti.com/thecheckin/booth-rent-vs-commission)
- [Estructuras de comisiones en salones, Zenoti (comisión por producto de 10 a 15 %)](https://www.zenoti.com/es/thecheckin/salon-commission-structure)
- [Métodos de compensación para salón o spa, Square](https://squareup.com/us/es/townsquare/salon-pay-structures)
- [Cómo pagar comisiones a tus estilistas, AgendaPro](https://agendapro.com/blog/como-pagar-comisiones/)
- [Comisiones en salones, Rework](https://resources.rework.com/es/libraries/beauty-center-growth/commission-structures-salons)
