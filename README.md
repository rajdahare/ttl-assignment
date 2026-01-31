# TTL – True To Life (Horse Supplements)

Single-page marketing site built from Figma design. React (Vite), frontend-only, production-ready structure.

## Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/          # Reusable UI
    common/            # Button, Container, Logo, SectionTitle, Slider
    layout/           # TopBar, Header, Footer
    sections/         # Hero, Solutions, Mission, Products, BannerMid, etc.
  constants/          # theme.js, routes.js (section IDs, nav links)
  data/               # products.js, testimonials.js (replace with API later)
  pages/              # Home (single-page composition)
  styles/             # variables.css (design tokens)
  App.jsx
  main.jsx
```

## Component logic

- **Layout:** TopBar (red strip), Header (transparent over hero, fixed nav, mobile hamburger), Footer (multi-column, quick links, support, contact, social).
- **Navigation:** Single-page; nav links and "Shop Now" scroll to section IDs (hero, solutions, our-products, mission, contact).
- **Sliders:** Products and Testimonials use a shared `Slider` component (scroll-snap, prev/next arrows, responsive).
- **Images:** All images load from `/images/...`. Placeholders show fallback gradients until you add Figma exports. See `public/images/README.md` for expected paths.
- **Subscribe:** Form is UI-only; onSubmit shows a thank-you message (no backend).

## Design match

- Colors: TTL red (`#C41E3A`), white, black, light pink benefits background.
- Typography: Inter (Google Fonts).
- Sections and order follow the Figma: Hero → Solutions → Mission → Our Top Products → Mid banner → Support Horse → Testimonials → CTA → Benefits → Subscribe & Save → Stay Ahead → Footer.

## Adding your images

Export images from Figma and place them in `public/images/` as described in `public/images/README.md`. Update paths in `src/data/products.js` and `src/data/testimonials.js` if you use different filenames.
