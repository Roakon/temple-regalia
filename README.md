# Temple Regalia — Next.js + Tailwind

Alpha demo storefront. **Masonic products by Masons, for Masons.**

Full click-through flow: Home → Shop → Product → Cart → Checkout → Order confirmation.
All product visuals are inline SVG (work offline). Mock data — **no real payments**.

---

## Run locally

Requires Node.js 18.18+ installed.

```bash
npm install
npm run dev
```

Open http://localhost:3000

---

## Deploy

### Option A — Vercel (easiest, made by Next.js authors)

1. Push this folder to a GitHub repository.
2. Go to https://vercel.com, sign in with GitHub.
3. **Add New → Project**, select the repo.
4. Vercel auto-detects Next.js. Click **Deploy**.
5. You get a live link like `temple-regalia.vercel.app`.

Or via terminal:

```bash
npm install -g vercel
vercel
```

### Option B — Netlify

1. Push to GitHub.
2. On https://app.netlify.com → **Add new site → Import an existing project**.
3. Select the repo. Build command `next build` is auto-detected.
4. Deploy → live link.

---

## Structure

```
src/
  app/
    layout.jsx       Root layout + metadata
    page.jsx         The whole store (client component)
    globals.css      Tailwind directives + component classes
  components/
    Logo.jsx         Square-and-compasses seal + wordmark
    Art.jsx          Per-product SVG illustrations
  data/
    products.js      Product catalogue + helpers
tailwind.config.js   Theme tokens (gold / ink / parchment …)
```

---

## Notes before the meeting

- **Checkout is a visual demo** — no card is charged. To take real orders, connect Stripe
  or use headless Shopify behind this front end.
- Product images are stylised SVG placeholders. Swap them for real photographs later
  (drop image files in `public/` and replace `<Art />` with `<img>`).
