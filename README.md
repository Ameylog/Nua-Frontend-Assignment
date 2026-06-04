# Summit Gear — Product Detail Page

A production-quality PDP (Product Detail Page) for a premium outdoor gear store, built as a frontend assignment.

##Deploy Link
https://nua-frontend-assignment.vercel.app/product/1

## Stack
- **React 19** with hooks (no class components)
- **TypeScript**
- **SCSS Modules** (no Tailwind, no CSS-in-JS)
- **Vite** as the build tool
- **React Router v7** for URL state
- **Context API + useReducer** for global cart state

## Setup

```bash
# 1. Clone the repo
git clone <your-repo-url>
cd outdoor-pdp

# 2. Install dependencies (requires Node 18+)
npm install

# 3. Start the dev server
npm run dev
# → http://localhost:5173

# 4. Production build
npm run build
```

## Features

### Image Gallery
- Large primary image with thumbnail row
- **Hover-to-zoom** on desktop (CSS transform, GPU-accelerated)
- Horizontal scroll thumbnails on mobile with dot indicators
- Active thumbnail has a highlighted border

### Product Info Panel
- Product name, brand, price
- Sale price with original crossed out (20% off on select products)
- Colour swatches (Forest / Stone / Midnight)
- Size selector with **sold out**, **low stock ("Only N left")**, and **available** states
- Quantity picker (min 1, max = available stock for selected variant)
- **Add to Cart** with loading spinner and simulated 20% async failure rate
- Delivery estimate line (shown for eligible categories)

### State & Persistence
- ✅ **Cart persists in localStorage** — survives page refresh
- ✅ **Selected variant in URL** (`?color=Forest&size=M`) — page is deep-linkable
- ✅ **Rehydrated on mount** from localStorage

### Product Details (below fold)
- **Tabs**: Description · Specifications · Reviews
- Specifications: key-value table
- Reviews: 3 static cards with star ratings and verified badge

### Responsive Layout
- **Desktop (>767px)**: Two-column grid (55% gallery / 45% info)
- **Mobile (≤767px)**: Single column, thumbnails scroll horizontally

## Project Structure

```
src/
  components/
    ImageGallery/     ← Gallery + zoom + thumbnails
    ProductInfo/      ← Price, swatches, sizes, qty, CTA
    ProductDetails/   ← Tabs: description, specs, reviews
    CartIcon/         ← Cart button + dropdown panel
    Layout/           ← Navbar
  hooks/
    useProduct.ts     ← Fetches from FakeStoreAPI
    useVariantURL.ts  ← Syncs colour+size with URL params
  stores/
    cartStore.tsx     ← Context + useReducer + localStorage
  router/
    index.tsx         ← React Router setup
  data/
    productData.ts    ← Mock variants, reviews, specs
  styles/
    _variables.scss
    _mixins.scss
    global.scss
  types/
    index.ts
  pages/
    PDPPage.tsx       ← Assembles the full PDP
docs/
  lighthouse.png      ← Lighthouse audit screenshot
DECISIONS.md          ← Architectural decisions
```

## Design Decisions
See [DECISIONS.md](./DECISIONS.md) for detailed justification of:
- Tabs vs Accordion
- CSS zoom vs background-position trick
- Context API vs Redux Toolkit

## Known Trade-offs
- Variant images are mocked — FakeStoreAPI returns one image per product, so all thumbnails show the same image with cache-busting params
- Reviews are static (no API for reviews in FakeStoreAPI)
- No authentication or checkout flow (out of scope)

## Live URL
https://nua-frontend-assignment.vercel.app/product/1

## Lighthouse
See `/docs/lighthouse.png` for the audit screenshot.
![alt text](image.png)
