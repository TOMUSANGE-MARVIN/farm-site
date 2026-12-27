# SmartFarm website

The public marketing site for SmartFarm, built on this repository's original
Agrion farm template (Bootstrap and jQuery plugins, loaded in `index.html`)
with React Router pages on top.

Pages: Home, About, Features, Solutions (an overview and one page for each
farm type), Pricing and Contact, plus a 404 page.

## Run it

From the monorepo root (dependencies install through the root workspace):

```sh
npm install
npm run dev -w @smart-farm/site      # http://localhost:3002
npm run build -w @smart-farm/site    # static files in apps/site/dist
npm run lint -w @smart-farm/site
```

## Settings

Set these as environment variables at build time, or in `apps/site/.env`.

| Variable | What it does | Default |
| --- | --- | --- |
| `VITE_APP_URL` | Where the web app lives. Used by Sign in and Start free. | `http://localhost:3001` |
| `VITE_CONTACT_EMAIL` | Shown on the site, and where the contact form sends (it opens the visitor's email app). | empty |
| `VITE_CONTACT_PHONE` | Shown in the footer, mobile menu and contact page. | empty |

Empty contact details are hidden. Without `VITE_CONTACT_EMAIL`, a production
build shows a "Start free" box in place of the contact form.

Also in `src/config.js`:

- `PRICES`: a plan whose price is `null` shows "Ask Us" and links to the
  contact page. To publish one:
  `standard: { amount: 49, currency: 'USD', per: 'per month' }`.
- `SOCIAL`: footer and mobile-menu social links, empty by default.

Plan **limits** on the pricing page are copied from
`apps/api/src/modules/plans/plans.catalog.ts`. If you change them there,
change `src/pages/Pricing.jsx` too.

## Where things are

| Path | What |
| --- | --- |
| `src/pages/` | One file per page. |
| `src/data/solutions.js` | The farm types on the Solutions pages: text, images and icons. |
| `src/components/` | Header, footer, layout (starts the template's jQuery plugins on each page change), contact form and small helpers. |
| `public/assets/css/smartfarm.css` | SmartFarm additions to the template: header buttons, pricing cards, comparison table and fixes. Uses the template's colour variables. |
| `public/assets/` | The template's CSS, plugins, fonts and images. |

## Hosting

`dist/` is static. Because routes are client-side, the host must serve
`index.html` for unknown paths (a "single-page app" rewrite). The site has its
own 404 page.

## Before publishing

- Several images in `public/assets/images` are stock-photo previews or press
  photos (for example files named `istockphoto-…`, `AdobeStock_…` and
  `360_F_…`). Check you have the rights to the ones that are used, or replace
  them.
- The Agrion template is a paid theme; publishing needs its licence.
- Copy describes only what the product does today. There are no testimonials,
  customer logos or usage figures; add them only when they are real.
