# Plan del landing

Diez secciones. El texto final vive en los componentes de `src/components`.

Orden actual: encabezado, hero con demo interactivo, franja de giros, funciones en mosaico, calculadora de citas perdidas, cómo funciona, historia, precios (mensual, anual, de por vida), preguntas, llamado final y pie.

Plan original:

1. **Encabezado**: logo, enlaces (Funciones, Precios, Preguntas), botón "Prueba gratis".
2. **Hero**: "Tu agenda llena, sin perseguir a nadie por WhatsApp." Subtítulo sobre reservas en línea, recordatorios y clientes en un solo lugar. Botones "Empieza gratis 14 días" y "Ver precios". Maqueta de la agenda del día.
3. **Para quién es**: barberías, salones, estéticas y profesionales independientes.
4. **Funciones (4)**: reservas en línea 24/7, recordatorios automáticos, clientes e historial, reportes del negocio.
5. **Cómo funciona**: 3 pasos. Crea tu cuenta, comparte tu enlace, recibe citas.
6. **Historia de Crabs**: Gestaly nació en Crabs Barbershop para resolver su propia agenda y ahora se abre a todos.
7. **Precios**: Independiente, Negocio, Sucursales. Mensual o anual. Ver `PRECIOS.md`.
8. **Preguntas frecuentes**.
9. **Llamado final**.
10. **Pie de página**: contacto, enlaces legales.

## Datos confirmados

- Tus clientes reservan sin crear cuenta. Si quieren, pueden crear una para ver su historial y reservar más rápido.
- Se puede cancelar el plan cuando quieras.
- Se pueden importar clientes desde Excel.
- Pagos de la suscripción con todos los métodos que Stripe ofrece en México.
- Precios y prueba gratis: definidos con el análisis de `PRECIOS.md`.

## [PENDIENTE]

- **Canal de recordatorios**: WhatsApp, correo o ambos. Mientras tanto el sitio dice "recordatorios automáticos" sin nombrar canal (`site.reminders` en `src/lib/site.ts`).
- **Crabs Barbershop**: confirmar que se puede nombrar y si hay una frase real del dueño. Hoy se nombra, sin frase.
- **Contacto y dominio**: correo o WhatsApp del pie de página y dominio final. Hoy usa `gestaly.com` y `hola@gestaly.com` como marcadores.
- **Avisos legales**: términos y privacidad aún no existen.
