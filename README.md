# Asignación 4 — Colección Arco

Aplicación React + Vite que consume una API local personalizada y muestra productos exclusivos como cards.

## Requisitos implementados

- Fetch a `/custom-api/products.json`.
- Maneja tres estados: `loading`, `error`, `data`.
- `ProductList` gestiona el fetch y los estados.
- `ProductCard` es un componente puro que recibe props.
- `App.jsx` solo monta `<ProductList />`.
- CSS propio sin librerías externas.

## Ejecutar localmente

1. `npm install`
2. `npm run dev`

## Notas

- Si el fetch falla, revisa la consola y la pestaña Network.
- La API personalizada está en `public/custom-api/products.json`.
- Para desplegar en GitHub Pages, configura `base: './'` en `vite.config.js`.
