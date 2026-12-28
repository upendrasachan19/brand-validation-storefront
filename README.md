# Dual-Line Brand Validation Storefront

A single Vite + React + TypeScript + Tailwind CSS site with three routes, built to run side-by-side Instagram ad validation tests for two fashion lines without the price tiers clashing.

| Route | Purpose |
| --- | --- |
| `/` | **Validation Hub** (internal): previews both storefronts, shows the ad landing URLs, and reports whether the Meta Pixel and lead webhook are configured. Don't run ads to this page. |
| `/resort` | **Resort line**: bikinis & sarongs, ₹499–₹999. Placeholder brand `SOLÉA RESORT`. 6 SKUs, sizes XS–XL. |
| `/atelier` | **Atelier line**: custom designer blouses & corsets, ₹3,500–₹14,500. Brand `RARE & RISK ATELIER`. 6 SKUs, Standard size (XS–XXL) or Custom-fit measurements. |

No payment is collected anywhere. Clicking **Reserve Set** / **Reserve / Pre-Order** opens a waitlist modal ("First Drop Opening Soon" / "Private First Drop") that asks for a 10-digit Indian WhatsApp number.

## Quick start

```bash
npm install
cp .env.example .env   # optional: add pixel ID / webhook
npm run dev            # http://localhost:5173
npm run build          # type-check + production build into dist/
npm run preview        # serve dist/ locally
```

## Editing brands, SKUs and images

Everything customer-facing lives in **`src/config/brands.ts`**:

- `resortBrand.name` is the placeholder `SOLÉA RESORT`. Change it to the real resort brand name.
- `atelierBrand.name` is `RARE & RISK ATELIER`.
- Each brand has `products`: `id`, `name`, `price` (INR), `image`, `imageAlt`, `description`, optional `badge` and `hero`.
- Copy such as the hero headline, reassurance bullets, CTA labels and modal text is in the same file.
- `sizes` controls the size chips per line.

**Images** live in `public/images/`. Six editorial images are included and reused across the SKUs:

- `resort-ivory-crochet.jpg`, `resort-terracotta-combo.jpg`, `resort-sarong-coastal.jpg`
- `atelier-mirror-blouse.jpg`, `atelier-ivory-corset.jpg`, `atelier-champagne-saree.jpg`

To swap one, drop a new file into `public/images/` (portrait 3:4 works best, ideally under ~400 KB) and change the `img('...')` filename on that product. Real product photos will convert better than these placeholders once samples exist.

## Environment variables

Set these in `.env` locally or in your host's environment settings. Vite inlines `VITE_*` variables at **build time**, so rebuild/redeploy after changing them.

| Variable | Purpose |
| --- | --- |
| `VITE_META_PIXEL_ID` | Meta Pixel ID. If empty, the pixel is not loaded and events are logged to the browser console. |
| `VITE_LEAD_WEBHOOK_URL` | Endpoint that receives each lead as a JSON POST. If empty, leads are only kept in the visitor's browser. |
| `VITE_BASE` | Base path. Leave `/` for Vercel/Netlify/custom domains; set `/your-repo-name/` for a GitHub Pages project site. |

## Meta Pixel events

Implemented in `src/lib/analytics.ts`. Every event carries `content_name`, `content_category` (`resort` or `atelier`), `content_ids`, `value`, `currency: "INR"` and `line`.

| Event | When |
| --- | --- |
| `PageView` | Pixel initialises |
| `ViewContent` | A storefront (`/resort` or `/atelier`) loads |
| `AddToCart` | Visitor picks a size, or clicks reserve (once per product) |
| `InitiateCheckout` | Visitor clicks Reserve and the waitlist modal opens |
| `Lead` | Visitor submits a valid WhatsApp number |

For ad optimisation, use **Leads** (or Conversions optimised for the `Lead` event) and compare cost per Lead between `/resort` and `/atelier`. Use URL parameters on ad links so leads carry their source:

```
https://your-domain.com/resort?utm_source=instagram&utm_medium=paid&utm_campaign=resort_validation&utm_content=creative_a
https://your-domain.com/atelier?utm_source=instagram&utm_medium=paid&utm_campaign=atelier_validation&utm_content=creative_a
```

UTMs (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, plus `fbclid`) are captured on landing, kept for the session, and attached to each lead.

## Collecting leads in a Google Sheet

Each lead is always backed up to the visitor's `localStorage` (key `validation_leads`), but that copy stays on the visitor's device. **Set a webhook before running ads** so leads reach you.

Lead JSON shape:

```json
{
  "id": "…",
  "submitted_at": "2026-12-28T10:26:46.822Z",
  "line": "atelier",
  "brand": "RARE & RISK ATELIER",
  "whatsapp": "+919123456789",
  "sku_id": "atelier-champagne-corset-saree",
  "sku": "Champagne Corset + Pre-Draped Organza Saree Set",
  "price": 14500,
  "currency": "INR",
  "size": "Custom-fit measurements",
  "fit": "custom",
  "measurements": { "Bust": "34" },
  "page_url": "https://…/atelier?utm_source=instagram…",
  "landing_path": "/atelier",
  "utm": { "utm_source": "instagram", "utm_campaign": "atelier_validation" }
}
```

Google Apps Script webhook:

1. Create a Google Sheet with a header row: `submitted_at, line, brand, whatsapp, sku, price, size, fit, utm_source, utm_medium, utm_campaign, utm_content, page_url`.
2. **Extensions → Apps Script**, paste:

```javascript
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var u = d.utm || {};
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow([
    d.submitted_at, d.line, d.brand, "'" + d.whatsapp, d.sku, d.price, d.size, d.fit,
    u.utm_source || '', u.utm_medium || '', u.utm_campaign || '', u.utm_content || '', d.page_url
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
```

3. **Deploy → New deployment → Web app**, execute as *Me*, access *Anyone*. Copy the `/exec` URL into `VITE_LEAD_WEBHOOK_URL`.

The site sends the body as `text/plain` so the browser skips the CORS preflight that Apps Script can't answer. Make, Zapier Catch Hooks or Formspree also work.

## Deploying

**Vercel**: import the repo. Framework preset *Vite*, build `npm run build`, output `dist`. `vercel.json` rewrites all paths to `index.html`, so `/resort` and `/atelier` work on direct loads and refreshes. Add the env vars in Project Settings.

**Netlify**: build `npm run build`, publish `dist`. `public/_redirects` provides the SPA fallback.

**GitHub Pages**:
- User/organisation site or custom domain: `npm run build`, publish `dist/` (for example with the `actions/deploy-pages` workflow). `public/404.html` redirects deep links back into the app and `index.html` restores the path.
- Project site (`username.github.io/<repo>/`): set `VITE_BASE=/<repo>/` and, in `public/404.html`, set `pathSegmentsToKeep = 1`.

## Project layout

```
src/config/brands.ts        Brand names, copy, SKUs, prices, images
src/lib/analytics.ts        Meta Pixel init + event tracking
src/lib/leads.ts            WhatsApp validation, webhook POST, localStorage fallback
src/lib/utm.ts              UTM capture
src/pages/Hub.tsx           / validation hub
src/pages/Storefront.tsx    /resort and /atelier
src/components/ProductCard.tsx
src/components/WaitlistModal.tsx
public/images/              Editorial images
```
