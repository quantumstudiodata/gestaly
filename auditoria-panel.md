# Auditoría del panel (celular)

Revisado en celular (390 px) con producción (f94a3d6) y con la rama (b53884f).

**Causa principal:** metí las pantallas del sistema dentro del panel oscuro en lugar de diseñar pantallas propias del panel. Por eso hay botones blancos, menús claros, cosas desalineadas, secciones repetidas y enlaces que te sacan al sistema.

---

## A. Decisiones que no respeté

| # | Qué está mal | Por qué pasa | Arreglo |
|---|---|---|---|
| 1 | **Agregar sucursal pide "Su enlace"**, aunque quedamos en un solo enlace. | El modal todavía tiene el campo de enlace por sucursal (Ventanas.tsx). | Quitar el campo. Todas las sucursales usan el enlace único, y el cliente elige la sucursal al reservar. |
| 2 | **Diseñar sigue dentro de Configurar** ("Tu página") y en producción abre el editor viejo. | El Diseñar nuevo (Página B) solo está en la rama. Además, Configurar y Por configurar todavía tienen la fila "Tu página". | Publicar el Diseñar nuevo y quitar "Tu página" de Configurar. Diseñar queda solo en su pestaña. |
| 3 | **Agregar persona no deja la configuración completa.** Pasa igual desde Equipo hoy, desde Equipo y desde Agregar sucursal. | El modal solo pide nombre y puesto, y manda a Usuarios "después". | Un asistente en pasos dentro del mismo modal: Datos, Sucursales, Permisos, Horario, Pago y Listo (con su usuario y contraseña). No se guarda a medias. Es el mismo asistente desde todos lados. |
| 4 | **Cobros sale en blanco y aparece el sistema.** | Hay enlaces del sistema dentro de las pantallas que se reutilizaron: el regreso de Stripe y "Anticipo en Citas" (PagosLinea), "Ir a Configurar negocio" (Promociones), "Tu página" (Citas), "Ver planes" (Usuarios) y la redirección del plan Agenda (Cobros). | Dentro del panel, todo enlace va al apartado del panel. Agregar una prueba que falle si alguno apunta a /ajustes. |
| 5 | **"Estilista Demo, Estilista Demo".** | El nombre se arma como "Negocio, Sucursal", y en la matriz la sucursal se llama igual que el negocio. | La matriz se llama "Estilista Demo" y las demás "Estilista Demo Centro", sin comas. El selector usa esos nombres en lugar de "Principal". |
| 6 | **El filtro de sucursales cambia de golpe.** | No hay transición. | Desvanecido suave de cifras y listas (unos 200 ms), sin animación si el celular tiene reducir movimiento. |

## B. Diseño

| # | Qué está mal | Arreglo |
|---|---|---|
| 7 | **Botones blancos** en todo el panel: Abrir Principal, Agregar sucursal, Agregar persona, Agregar categoría, Agregar usuario y pestañas. | Botones oscuros con borde. Un solo botón destacado por pantalla, y solo para la acción final (Guardar, Publicar). Los menús de "..." también oscuros. |
| 8 | **Agregar persona dentro de Agregar sucursal** muestra un bloque blanco raro. | Se reemplaza por el asistente del punto 3. |
| 9 | **Equipo hoy:** las personas parecen botones y no hacen nada. | Al tocar a alguien se abre su ficha: sus citas de hoy, su sucursal y "Editar permisos, horario y pago". |
| 10 | **Por configurar** es una tarjeta grande al final del inicio y repite a Configurar. | Una barra compacta arriba: "Te falta 1 paso: tu logo". Al tocarla se abre una ventana con lo que falta. Desaparece cuando todo está listo. |
| 11 | **"Abrir Principal"** no sirve cuando hay varias sucursales. | "Abrir sistema" con un menú de sucursales. Con una sola sucursal, abre directo. |
| 12 | **Servicios:** "Agregar categoría" blanco flotando a la derecha, pestañas blancas y menú "..." claro con texto deslavado. | Pantalla propia: arriba las pestañas Servicios y Promociones en oscuro, debajo la lista, y la acción "Agregar" dentro de la lista. Menús oscuros. |
| 13 | **Usuarios:** botones "+" y "Agregar usuario" repetidos, texto en letra de máquina, el detalle del pago cortado ("Comisión de 4…") y una fila café. | Una sola acción Agregar. Cada fila muestra nombre, puesto, sucursales y forma de pago en texto normal y completo. Al tocarla se abre la ficha en pasos (la misma del asistente). |
| 14 | **Cobros:** ", CLABE terminación 7891" sin nombre, texto cortado, y "Editar" y "Editar cobros..." repetidos. | Resumen en filas. Al tocar una fila se abre su edición. Sin textos de ayuda largos. |

## C. Estructura

| # | Qué está mal | Arreglo |
|---|---|---|
| 15 | **Horarios y citas está repetido:** "Horarios" y "Citas y reservas" abren la misma pantalla, y también salen en Por configurar. | Un solo apartado, "Horarios y citas", con 3 filas: Horario del negocio, Reglas para reservar, y Cambios y cancelaciones. Cada fila abre solo lo necesario, y lo avanzado queda escondido. |
| 16 | **La solicitud de datos de horarios y citas es larga y confusa** (más de 8 bloques con interruptores). | La misma reducción del punto 15, con valores sugeridos ya puestos. |
| 17 | **Una sucursal nueva no copia todo de la matriz:** citas, caja, metas y egresos empiezan vacíos. | Copiar todo de la matriz, mostrar "Igual que la matriz" y poder cambiar solo lo que sea distinto. |

## D. Publicación

| # | Qué está mal | Arreglo |
|---|---|---|
| 18 | **Lo de la rama no está en producción:** el Diseñar nuevo, el resumen de configuración en el sistema y el panel oculto para quien no tiene acceso. Por eso sigues viendo lo viejo. | Publicarlo y verificar en Vercel. |

---

## Orden propuesto

1. **Rápidos y críticos:**
   - Que nada te saque al sistema (4).
   - Nombres sin comas (5).
   - Quitar el enlace por sucursal (1).
   - Quitar "Tu página" de Configurar (2).
2. **Diseño general del inicio:**
   - Botones y menús oscuros (7).
   - Por configurar como barra arriba (10).
   - Abrir sistema con menú (11).
   - Equipo hoy con ficha (9).
   - Transición del filtro (6).
3. **Asistente completo de Agregar persona** (3, 8, 13).
4. **Rehacer los apartados con diseño propio:**
   - Servicios (12).
   - Usuarios (13).
   - Cobros (14).
   - Horarios y citas unificado (15, 16).
   - Copiar todo de la matriz (17).
5. **Publicar todo y verificar en celular.**
