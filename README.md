# FLAME HOUSE

The website for FLAME HOUSE (فليم هاوس), a grill and shawarma restaurant. It is a
static site: plain HTML, CSS and JavaScript, no build step and no server code. Every
price, product, photo reference and contact detail is read from one file at runtime,
so the site can be updated without touching the markup.

Arabic is the default language and English is the switch. The layout is
right-to-left in Arabic and left-to-right in English, and both are responsive down
to 390px.

## What is in the box

| Path | What it is |
| --- | --- |
| `index.html` | The whole one-page site: hero, menu, deals, gallery, reviews, contact, cart |
| `reserve.html` | Table reservation page |
| `orders.html` | Order history and order tracking for the customer's own browser |
| `menu-print.html` | Print-friendly menu |
| `social.html`, `assets/social/` | Social post and story images built from the same data |
| `assets/js/data.js` | **All content and settings**: products, prices, categories, deals, promo codes, contact details, opening hours, reservation window, signature |
| `assets/js/app.js` | Site behaviour: menu rendering, filters, search, sort, product modal, cart, language switch |
| `assets/js/reserve.js`, `orders.js`, `orders-store.js`, `order-form.js`, `overrides.js`, `seo.js` | Reservation form, order history, the order hand-off, per-deploy overrides, structured data |
| `assets/css/styles.css`, `fonts.css`, `reserve.css`, `orders.css` | Styles |
| `assets/img/`, `assets/fonts/` | Product photos, icons, self-hosted fonts |
| `sw.js`, `manifest.json` | Service worker and installable-app manifest |
| `docs/guide-ar.md` | The day-to-day editing guide, in Arabic (how to change prices, items, contact details) |
| `CNAME` | Not in the repo. Set the custom domain at the host instead (see below) |

## Editing content

Open `assets/js/data.js`. Prices, items, categories, deals, promo codes, phone and
WhatsApp numbers, delivery settings and the signature block all live there.
`docs/guide-ar.md` explains each block in Arabic.

## Running it locally

No build step. Serve the folder with any static server, for example:

```bash
python3 -m http.server 8080
```

then open http://localhost:8080/ . Opening `index.html` straight from disk mostly
works, but the service worker and the JSON manifest need a real HTTP origin.

## Deploying

The site is plain static files, so any static host works. There is nothing to build;
publish the repository root as-is.

### GitHub Pages

1. Push this repository to GitHub (branch `main`).
2. Repository **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   then pick branch `main` and folder `/ (root)`.
3. The site appears at `https://<user>.github.io/<repo>/`.

Two things to change when the site moves to a new domain: `seo.url` in
`assets/js/data.js`, and the absolute URLs in `index.html`, `reserve.html`,
`sitemap.xml` and `robots.txt` (they currently point at the Surge domain). Those
values drive the canonical link, the Open Graph preview and the sitemap.

### Cloudflare Pages or Netlify

Connect the repository, leave the build command empty and set the output/publish
directory to the repository root. Every push to `main` redeploys.

### Surge (current host)

```bash
surge ./ your-domain.surge.sh
```

## Before this is a live restaurant site

The cart, the order history and the reservation form are all client-side. Orders are
handed to WhatsApp and the reservation form posts to a Google Form, because there is
no backend. If real order records are needed, that needs a server or a form service.
