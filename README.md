# Gestaly

Agenda en línea para barberías, salones y profesionales independientes. Nació en Crabs Barbershop.

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS v4
- Fuentes: Bricolage Grotesque (títulos) y Geist (texto) con `next/font`
- Listo para desplegar en Vercel

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run typecheck
```

## Estructura

```
docs/            DESIGN.md, PLAN-LANDING.md, PRECIOS.md
src/app/         layout, página principal, estilos globales, ícono
src/components/  secciones del landing, precios, preguntas y maquetas de la app
src/lib/site.ts  precios, contacto y datos pendientes en un solo lugar
```

## Pendientes

Ver `docs/PLAN-LANDING.md`, sección [PENDIENTE].
