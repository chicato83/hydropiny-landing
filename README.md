# Hydropiny Landing Page

Web landing para la tarjeta electrónica de hydroponía.

## Tecnologías

- **Framework**: Astro
- **Despliegue**: Cloudflare Pages
- **Idiomas**: ES/EN (toggle)
- **Checkout**: Stripe Payment Links + WhatsApp

## Desarrollo

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Tests

```bash
npm test
```

## Deploy

El deploy se hace automáticamente vía GitHub Actions al hacer push a `main`.

Requiere secrets de Cloudflare:
- `CLOUDFLARE_ACCOUNT_ID`

## Estructura

```
src/
├── components/      # React Preact components
├── layouts/         # Layout base
├── pages/           # Páginas
├── styles/          # CSS global
└── data/            # Datos de productos

public/
├── images/          # Assets
└── favicon.svg
```

## Personalizar

Editar `src/data/products.js` con los productos reales y actualizar los enlaces de Stripe.