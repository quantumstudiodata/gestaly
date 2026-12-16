# Auditoría 2 del panel (celular y PC, con muchos datos)

Prueba local con un negocio de 7 sucursales y 41 personas (algunas pendientes, algunas desactivadas, asignadas a varias sucursales).
Celular 390 px y PC 1440 px. Se revisó el panel del titular, las ventanas, el asistente de alta, la ficha, Diseñar y la vista de un Administrador en el sistema.
Capturas en `capturas/auditoria2/`.

Sin errores de JavaScript, sin desbordes horizontales y sin fondos claros fuera de lo intencional dentro del panel.

## Críticos (lógica o datos falsos)

1. **"Atienden hoy 97" y "Equipo hoy 97" están inflados.** Se suma la gente de cada sucursal, así que una persona en 4 sucursales cuenta 4 veces. En Equipo dice 41 personas, en Configurar 37 usuarios y en Pagos al equipo 32. "Ver 92 más" repite personas. Contar personas únicas.
2. **Dos sucursales se llaman igual.** Si el nombre del negocio contiene el de la sucursal (negocio "Barbería Navaja Norte", sucursal "Norte"), la sucursal se muestra igual que la matriz. Pasa en Abrir sistema, en la lista de Sucursales, en la ficha y en el selector. Es imposible saber cuál es cuál.
3. **Las páginas de propuestas están públicas.** `gestally.com/propuestas/nuevo-panel/...` abre sin sesión (responde 200 en producción). Son maquetas del panel con datos de ejemplo. Rompe "quien no tiene acceso no debe saber que el panel existe". Cerrarlas o borrarlas.
4. **Cuatro medidas distintas del avance.** Negocios: "Te faltan 2 pasos". Ventana: "6 de 8 listos". Configurar: "6 de 7 apartados listos". Sistema del Administrador: "listo al 86%". Usar una sola.
5. **El Administrador salta del sistema claro al panel oscuro.** En Ajustes del sistema, "Cambiar" (solo en Servicios y en Cobros) lleva a `/cuenta/barberia/...` con la barra del panel y un solo botón "Configurar". Es el "detalle del sistema anterior" que se nota: mezcla de dos diseños en el mismo flujo. Además Ajustes sigue diciendo "Si eres titular, arriba ves lo que le falta…" y el inicio tiene "Falta configurar, Configurar" y "Tu negocio está listo al 86%, Continuar", cuando el sistema ya es solo de consulta.

## Altos (diseño y usabilidad)

6. **Negocios en celular mide 3,664 px** (unas 4.3 pantallas). Ver la propuesta abajo.
7. **Equipo en PC mide 5,092 px.** La columna Sucursal lista los nombres completos de hasta 4 sucursales y cada fila crece a 5 renglones. Mostrar "Norte, Sur +2" o "4 sucursales".
8. **Equipo en celular no tiene filtros.** Solo hay búsqueda; los filtros de puesto y sucursal existen en PC pero no aparecen. Tampoco se ve la sucursal en cada fila. Con 41 personas es una lista larga sin agrupar (3,419 px).
9. **Configuración del Administrador mide 6,377 px** en celular: lista a las 37 personas una por una dentro de la tarjeta Usuarios. Mostrar conteo por puesto y un enlace a Equipo.
10. **"Buscar persona" en Agregar sucursal es un campo blanco**, el único elemento claro que queda en una ventana del panel.
11. **Las pilas de avatares de cada sucursal cortan las iniciales** ("Al", "Bs" encimadas). Con 6 personas se ven como manchas. Mostrar 3 avatares y "+9".
12. **La ficha de una persona con 7 sucursales** es una lista de 7 interruptores; "Plaza Galerí…" se corta. Agrupar en "Trabaja en 2 de 7" con la lista plegada.
13. **En Agregar sucursal, cada persona dice "En Barbería Navaja Norte y Barbería Navaja Norte Centro y Barbería…"** en tres renglones. Usar solo el nombre corto de la sucursal.
14. **Cobrado $0 con "↓100% menos que el miércoles pasado"** se ve alarmante a primera hora. Antes de la primera venta del día, no mostrar porcentaje.
15. **Diseñar en celular:** el título se corta en "Dis…" y el selector en "Barbería …". En la vista previa, las pestañas de sucursales quedan debajo de la isla del teléfono.

## Medios (textos y consistencia)

16. Nombres largos de sucursal repiten el del negocio en todos lados ("Barbería Navaja Norte Plaza Galerías"). Dentro del panel basta "Plaza Galerías" y "Matriz".
17. Cuenta: "Plan Negocio, Principal" usa el nombre viejo; en el resto se dice "Matriz".
18. Equipo: la fila del titular muestra "Tu correo" en letra de usuario, como si fuera su usuario. En el sistema su usuario es DGOMEZ.
19. Configurar: el resumen de Horarios se corta ("reservas …"). Dejar dos renglones.
20. Egresos: empieza con dos interruptores de pagos automáticos antes de Categorías y Gastos frecuentes. Lo más usado va primero.
21. "Puestos y permisos" en Equipo se ve como un botón deshabilitado (borde tenue).
22. Cuenta: sesiones sin aparato ni navegador ("Tu cuenta") y "Ver 37 más". Agrupar por persona o mostrar solo las del titular.

## Carga lenta

Medido: en local cada pantalla tarda unos 0.6 s y Diseñar 1.1 s. En producción, la primera respuesta tarda de 0.7 a 1.8 s antes de mostrar algo. Causas:

- **No hay `loading.tsx` en ninguna ruta.** Al tocar un apartado no pasa nada visible hasta que llega la página completa; parece congelado.
- **El panel carga todas las pestañas a la vez.** `/cuenta` trae Negocios, Configurar, Equipo y Cuenta para todas las sucursales en una sola petición. Con 7 sucursales son unas 6 consultas por sucursal (más de 40), con un máximo de 5 conexiones: se forman en fila.
- **Doble salto al abrir un apartado:** `/cuenta/ir` guarda la sucursal y redirige, y luego la página vuelve a pedir cuenta, sesión y negocio.
- Las funciones corren en Washington (iad1); si la base está en otra región, cada consulta suma ese viaje.

Propuesta: esqueletos de carga en el panel y en los apartados, cargar cada pestaña al abrirla, juntar las consultas por sucursal en una sola por tipo y quitar el salto por `/cuenta/ir` cuando la sucursal ya es la activa.

## Propuesta: Negocios en celular (de 3,664 px a unos 1,500 px)

Orden actual: encabezado, Abrir sistema, aviso de pendientes, Hoy (3 cifras en bloques grandes), Tus enlaces (330 px), Sucursales (7 tarjetas de 140 px), Equipo hoy, Próximas citas.

Propuesto:

1. **Encabezado compacto:** nombre, plan y Abrir sistema en una línea con un botón de compartir (los dos enlaces pasan a una hoja que se abre desde ahí). Ahorra unos 330 px.
2. **Aviso de pendientes** en una sola línea (sin cambios).
3. **Hoy en una franja:** Cobrado grande a la izquierda; Citas y Atienden como dos cifras chicas a la derecha. Ahorra unos 250 px.
4. **Sucursales como filas de una línea:** nombre corto, cobrado y citas a la derecha, sin pila de avatares. Se ven las 3 con más actividad y "Ver las 7". Ahorra unos 800 px.
5. **Equipo hoy y Próximas citas en una sola tarjeta** con dos pestañas ("Equipo" y "Citas"), 4 renglones cada una y "Ver todo". Ahorra unos 900 px.

En PC se queda como está (las dos columnas ya funcionan), salvo los arreglos de conteo y nombres.

## Lo que está bien

- Navegación inferior, ventanas y pie de ventanas sin franjas claras.
- Asistente de Agregar persona claro en 5 pasos, con permisos agrupados.
- Horario del negocio legible en celular.
- Equipo como lista única funciona: ficha, permisos y regreso a Equipo.
