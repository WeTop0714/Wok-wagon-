# WeSHOP

A dark-themed storefront for **WeSHOP**, a multi-category dropshipping
business. Built with plain HTML, CSS, and JavaScript — no build step,
no framework, no dependencies to install.

**[Live preview →](#deploying-to-github-pages)** (set up in one step below)

## What's included

- Responsive storefront with hero, trust badges, category browser,
  filterable product grid, "why us" section, and a newsletter signup
- Dark, "shipping manifest" visual theme (amber accent, dashed
  cut-lines, barcode motifs, SKU-style labels)
- Product and category data lives in one plain JS array — no CMS or
  backend needed to add or remove items
- Accessible by default: keyboard-focus states, skip link, semantic
  markup, `prefers-reduced-motion` support
- Fully responsive down to mobile, with a working mobile nav

## File structure

```
weshop/
├── index.html        # Page structure and content
├── css/
│   └── styles.css    # All styling (design tokens at the top)
├── js/
│   └── script.js      # Product data + all interactivity
└── README.md
```

## Running it locally

No build tools required. Either:

1. Open `index.html` directly in a browser, or
2. Serve it locally so relative paths behave the same as in production:

   ```bash
   cd weshop
   python3 -m http.server 8000
   ```

   then visit `http://localhost:8000`.

## Editing your catalog

Open `js/script.js`. Two things control the whole store:

- **`CATEGORIES`** — the list of categories, each with a label and an
  accent color used for its tag and swatch.
- **`PRODUCTS`** — one object per product: `sku`, `name`, `category`
  (must match a key in `CATEGORIES`), `price`, and an optional `was`
  price to show a strikethrough sale price.

Add, remove, or edit entries in either array and the category strip,
filter buttons, and product grid all update automatically — nothing
else in the code needs to change.

To connect this to a real supplier/dropshipping backend (e.g. a
product feed from AliExpress, CJ Dropshipping, Spocket, etc.), the
cleanest path is to replace the static `PRODUCTS` array with a
`fetch()` call to whatever API or JSON feed your supplier provides,
inside the same file.

## Deploying to GitHub Pages

1. Create a new repository on GitHub (e.g. `weshop`) and push this
   folder's contents to it — see "Pushing this to GitHub" below.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a
   branch**, pick the `main` branch and the `/ (root)` folder, then
   save.
4. GitHub will publish the site at
   `https://<your-username>.github.io/<repo-name>/` within a minute
   or two.

## Pushing this to GitHub

From inside this folder:

```bash
git init
git add .
git commit -m "Initial commit: WeSHOP storefront"
git branch -M main
git remote add origin https://github.com/<your-username>/weshop.git
git push -u origin main
```

(Create the empty repository on GitHub first, without a README, so
there's nothing to merge conflict with.)

## Notes

This is a front-end storefront template — there's no shopping cart
persistence, checkout, or payment processing wired up yet. The "Add
to Cart" button and newsletter form are working UI states meant to be
connected to a real backend, checkout provider (Shopify, Stripe
Checkout, Snipcart, etc.), or your dropshipping platform of choice.
