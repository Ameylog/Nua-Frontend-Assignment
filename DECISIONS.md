# DECISIONS.md

## Architectural Decisions (300–500 words)

---

### 1. Tabs vs Accordion for the Product Details section

I chose **Tabs** over an Accordion.

The options were:
- **Accordion**: Each section (Description, Specs, Reviews) can expand/collapse independently. Good for FAQs or when users need to cross-reference multiple open sections at once.
- **Tabs**: One panel is visible at a time. Better for scanning distinct content categories.

I went with Tabs because:
- Users typically want to read *one* section fully before switching, not compare two simultaneously.
- The three sections (Description, Specs, Reviews) are logically separate — not related FAQs.
- Tabs are more scannable on desktop, where the PDP already has a lot of vertical content below the fold.
- Accordion would add extra click targets in a section that's already below a dense product panel.

If this were an FAQ or a complex returns/shipping/warranty grouping, I'd use Accordion.

---

### 2. Image zoom implementation — CSS transform vs JS background-position trick

I had two real options:
- **CSS `transform: scale(2)` with `transform-origin` driven by mouse position**: Simple, GPU-accelerated, no layout reflow. Works perfectly for product images on a white background.
- **Background-image trick** (set the image as a `background-image`, use `background-position` on hover): Allows "infinite" zoom detail without scaling the element itself. Better for very high-res lifestyle imagery.

I chose the **CSS transform approach** because:
- FakeStoreAPI returns small product images (~400px), so background-position zoom would hit a resolution ceiling anyway.
- Transform is simpler to maintain and performs better on low-end devices.
- On mobile, zoom is disabled entirely since pinch-to-zoom is more natural and the transform causes layout issues in small viewports.

---

### 3. Context API + useReducer vs Redux Toolkit

The spec required global state. The options:
- **Redux Toolkit**: Powerful, devtools support, good for large apps with many slices of state and cross-slice derived data.
- **Context + useReducer**: Built into React, no extra dependencies, perfectly sufficient for a single cart slice.

I chose **Context + useReducer** because:
- The only global state here is the cart. There are no derived computed slices, no middleware requirements, no async thunks needed.
- Adding Redux Toolkit for one feature adds ~15kb and significant boilerplate.
- The reducer pattern is still testable and predictable — same benefits as Redux at a fraction of the complexity.

If this scaled to 5+ global state domains with cross-domain selectors, I'd reach for Redux or Zustand.

---

### What I'd clean up with more time

1. **Per-colour product images**: Currently all thumbnails are the same image with URL params to bust the cache. In a real product, each colour variant would have its own image set fetched from an API.
2. **Skeleton loader for the details section**: The tabs panel appears instantly from static data, but in a real app it would also be async.
3. **Error boundary**: A React ErrorBoundary wrapping the PDP would catch unexpected runtime errors gracefully.
4. **Accessibility audit**: A full axe-core pass — particularly focus management when tabs switch, and making the cart dropdown a proper focus trap.
5. **Testing**: I'd add Vitest unit tests for `cartReducer` (add/remove/update), `getStockStatus`, and the quantity cap logic in `QuantityPicker`.
