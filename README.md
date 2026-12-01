# ShopNest React Frontend

A responsive ShopNest storefront built for the React Module End Assignment 3.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, then preview it with `npm run preview`.

## Included assignment requirements

- React Router routes for Home, Products, Product Detail (`/products/:id`), Cart, and Contact.
- Reusable Navbar, ProductCard, ProductGrid, CategoryFilter, and CartItem components.
- Context API cart state with add, remove, quantity controls, and local persistence.
- Axios product requests with loading and friendly error states.
- Responsive product search, category filtering, sorting, item details, and cart totals.
- Netlify configuration includes a single-page-app redirect so direct routes load correctly.

Products are currently loaded from the Fake Store API (`https://fakestoreapi.com`). Replace the API base URL in `src/services/products.js` when the ShopNest Phase 4 backend is available.
