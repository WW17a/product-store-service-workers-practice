# Lumière — Mini Product Store

A React + Vite + Tailwind CSS practice project for learning PWA and Service Worker caching.

## Stack
- React + JavaScript (SWC)
- Vite
- Tailwind CSS v4
- React Router
- Lucide React
- DummyJSON Products API

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Pages
- `/` — Landing page with hero, featured products and footer.
- `/products/:id` — Product details page.

## API
- Product list: `https://dummyjson.com/products`
- Product detail: `https://dummyjson.com/products/:id`

## Important for the PWA practice
This first version intentionally has **no Service Worker yet**. It uses ordinary network requests so you can establish a baseline before adding:
1. App-shell precaching.
2. Cache First for static assets and product images.
3. Network First for product API responses.
4. Stale While Revalidate for selected non-critical data.
5. Network Only for stock-sensitive operations.

The app uses a normal Vite development server. Service Worker testing should later be done on `localhost` or an HTTPS deployment.

## Notes
- Product data and images are supplied by DummyJSON.
- The category chips filter the products already fetched; they are not a full category API implementation.
- Search and shopping cart icons are visual placeholders. Cart/checkout is intentionally out of scope.
- Product stock/prices are demonstration data and must not be used for real purchasing decisions.
