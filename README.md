# PayForge — Merchant Payment Fleet & TCO Storefront

A multi-page **React 19 + Vite 8** web app for multi-outlet Indian merchants to browse POS & Soundbox hardware, estimate monthly Total Cost of Ownership (Buy vs. Rental), manage a live shopping cart, review GST-split billing, and save draft quotes.

---

## Tech Stack

- **React 19** (`useState`, `useRef`)
- **React Router 8** (`createBrowserRouter`, `RouterProvider`, `Outlet`, `useOutletContext`, `NavLink`, `Link`, `useNavigate`)
- **Vite 8** (ES-imported assets bundled from `src/assets/`)
- **Motion** (`motion` v15 installed)
- **Plain CSS** (`Lato` & `Google Sans`, responsive layouts)

---

## Key Features

- **Persistent Shell Layout (`RootLayout.jsx`):** Navbar, slide-over Cart drawer, global Toast notification system, and Footer stay mounted across every route so cart & quote state survive page navigation.
- **Horizontal & Vertical Hardware Catalogs:**
  - Home page features a scrollable **Smart POS + Soundbox** row and a 2-column **Accessories & Add-Ons** grid.
  - Dedicated **Fleet Page** (`/fleetpage`) displays the full 11-product lineup with ₹ Indian number formatting, stock badges, and pricing tags.
- **Interactive TCO Estimator (`/tco` & Home):**
  - Live **Monthly GMV per Outlet** slider (₹1L to ₹50L).
  - Working **Buy vs. Rental** toggle comparing ₹799/mo rental against ₹12,499 outright purchase amortized over 36 months.
  - Real-time calculation of **0.40% blended processing fee** and **Net Effective Cost (ex-GST)**.
- **Live Cart Drawer & GST Billing Page (`/billing`):**
  - Adding the same product multiple times increments its quantity instead of duplicating rows.
  - Cart drawer previews items with overflow count (`+N more item(s)`) and auto-closes when proceeding to billing.
  - Billing page calculates **Hardware Subtotal**, **5% Fleet Tier Discount**, **Taxable Value**, **CGST (9%)**, **SGST (9%)**, and **Total Payable** in real time.
  - Quantity `−` / `+` steppers update totals live and automatically remove an item when its quantity hits `0`.
  - Safe price parsing handles both numeric values and formatted strings (e.g., `"₹699/outlet/mo"`).
- **Draft Quote History (`/quote`):**
  - Saves frozen snapshots of the cart with a generated ID (`Q-XXXX`), date (`en-IN`), item list, and calculated total.
  - Empty-cart guard prevents saving blank quotes.
  - Conditional **Download as a .JSON file** button appears only once at least one quote exists.
- **Global Toast Notification System (`Toast.jsx`):**
  - Fixed top-right alert with auto-dismiss timer (`useRef` + `setTimeout`, 3 seconds) that resets cleanly on rapid clicks.
  - Different contextual messages for cart additions, successful quote saves, and empty-cart quote attempts.
  - Animated countdown progress bar and smooth CSS fade.
- **Supporting Pages:** Enterprise **Contact Sales** (`/contact`), **Privacy Policy** (`/privacypolicy`), and a themed **404 Not Found** catch-all (`*`).

---

## Routes

| Path | Page | Description |
| :--- | :--- | :--- |
| `/` | `HomePage` | Hero, CTA section, POS & Accessory grids, TCO Estimator |
| `/fleetpage` | `FleetPage` | Full 11-item hardware catalog & enterprise banner |
| `/tco` | `TcoPage` | Standalone TCO Estimator page |
| `/quote` | `QuotePage` | Saved draft quote history |
| `/contact` | `ContactPage` | Contact info cards, inquiry form & FAQs |
| `/billing` | `BillingPage` | Live cart summary, `−`/`+` steppers, payment options & GST split |
| `/privacypolicy` | `PrivacyPolicy` | Privacy policy page |
| `*` | `NotFoundPage` | Custom 404 fallback page |

---

## Instructor Testing Walkthrough

Please test the following flows without doing a hard browser refresh between steps (state is stored in memory via React `useState`):

1. **Add to Cart + Duplicate Quantity Handling**
   - On **`/`** (Home), click **Buy Now!** on any product.
   - Verify the top-right toast displays: **`"Successfully added to Cart!"`** and auto-hides after 3 seconds.
   - Click **Buy Now!** on the *same* product again, then add a second product.
   - Open the **Cart icon** in the Navbar and verify quantities increment (`x2`) rather than duplicating rows.

2. **Persistent State Across Navigation**
   - With items in your cart, click through **Fleet**, **TCO Estimator**, **Quote History**, and **Contact** in the Navbar.
   - Confirm there is no full page reload and the active tab updates.
   - Re-open the Cart drawer on another page and confirm your items are still there.

3. **Proceed to Billing & Live GST Recalculation**
   - Open the Cart drawer and click **`View all & proceed to billing →`**.
   - Verify the route switches to **`/billing`** and the Cart drawer closes automatically.
   - Use the **`+`** and **`−`** buttons on any item and watch **SKUs / units count**, **Subtotal**, **5% Discount**, **Taxable Value**, **CGST (9%)**, **SGST (9%)**, and **Total Payable** recalculate live.
   - Decrement an item down to `0` and confirm it is automatically removed from both Billing and the Cart drawer.

4. **Saving a Draft Quote (With Items)**
   - On **`/billing`** with at least one item in the cart, click **`Save as Draft Quote`**.
   - Verify the toast reads: **`"Quote recorded successfully! Visit the Quote page to view."`**
   - Navigate to **Quote History** (`/quote`).
   - Confirm the saved quote card displays its generated ID (`Q-XXXX`), date, product list with quantities, and total — and that the **`Download as a .JSON file`** button now appears.

5. **Empty Cart Billing & Empty Quote Guard (Different Toast!)**
   - Remove all items from the cart on **`/billing`** (or open **`/billing`** first before adding anything).
   - Confirm the empty-cart message is displayed inside **Selected Devices**.
   - Click **`Save as Draft Quote`** with an empty cart.
   - Verify a **different** toast appears: **`"Nothing on your cart to quote!"`** — and confirm no blank quote is added to **`/quote`**.

6. **TCO Estimator**
   - On **`/`** or **`/tco`**, drag the **Monthly GMV per Outlet** slider between **₹1L** and **₹50L**.
   - Toggle between **Buy** and **Rental** and verify both the hardware cost and **Net Effective Cost** update live.

7. **404 Fallback**
   - Visit a non-existent route (e.g., `/random-page`) and verify the custom **404 — Page Not Found** card renders inside the Navbar/Footer shell.

---

## Project Structure

```text
src/
├── assets/          # Bundled product, logo, and UI images (ES-imported)
├── Components/      # Reusable UI components
│   ├── cart.jsx
│   ├── catch.jsx
│   ├── estimator.jsx
│   ├── footer.jsx
│   ├── hero.jsx
│   ├── itemcart.jsx
│   ├── navbar.jsx
│   ├── ProductCard.jsx
│   ├── ProductGridHorizontal.jsx
│   ├── ProductGridVertical.jsx
│   ├── QuoteCard.jsx
│   ├── QuoteGrid.jsx
│   └── Toast.jsx
├── Data/            # Static product catalog data
│   ├── products.jsx
│   └── productsv.jsx
├── Layouts/         # Persistent app shell & shared state
│   └── RootLayout.jsx
├── Page/            # Route-level pages
│   ├── BillingPage.jsx
│   ├── ContactPage.jsx
│   ├── FleetPage.jsx
│   ├── HomePage.jsx
│   ├── NotFound.jsx
│   ├── PrivacyPolicy.jsx
│   ├── QuotePage.jsx
│   └── TcoPage.jsx
├── App.jsx          # createBrowserRouter & RouterProvider setup
├── index.css        # Global & scoped component styles
└── main.jsx         # App entry point
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Run local dev server
npm run dev

# Build for production
npm run build

# Run ESLint
npm run lint
```

---

## Notes / Known Scope

- All cart and quote state is stored in client-side React memory (`useState`), so a hard browser refresh resets cart and quote history to empty.
- Form submissions, promo codes, payment confirmation, Fleet filter pills, and the `.JSON` download button are currently UI-only placeholders intended for future wiring.
