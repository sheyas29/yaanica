# Yaanica — Curated for the Deliberate

> An editorial jewelry storefront built with Next.js 16, designed around the concept of **The Butterfly Cabinet** — midnight blue velvet, silver type, one cherry flash.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss)
![License](https://img.shields.io/badge/License-Private-red)

---

## ✨ Overview

Yaanica is a landing page and product catalog for an imitation jewelry brand targeting Gen Z & Millennials. The design follows a magazine editorial aesthetic where **no two product presentations are identical**.

### Key Features

- **Polaroid Pop-out Gallery** — 6 featured pieces with hero transparent PNGs that float over their cards
- **Masonry Archive Grid** — CSS columns layout where each card dynamically sizes to its image's natural aspect ratio
- **Category Filtering** — Vertical sidebar on desktop, horizontal scrollable pills on mobile (auto-derived from product data)
- **Dual Theme** — Midnight (dark) and Silver (light) modes with smooth 700ms transitions
- **Cart + WhatsApp Checkout** — Add-to-bag flow that generates a pre-filled WhatsApp message to the Yaanica team
- **Full Accessibility** — Focus traps on modals/drawers, aria-live announcements, keyboard navigation, WCAG-compliant focus rings
- **Mobile-first** — Touch swipe on image carousels, responsive at every breakpoint, iOS safe-area support

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Next.js 16](https://nextjs.org/) (App Router, static export) |
| UI | [React 19](https://react.dev/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) |
| Animation | [Framer Motion](https://www.framer.com/motion/) + CSS keyframes |
| Icons | [Lucide React](https://lucide.dev/) |
| Data | CSV-driven catalog with build-time image dimension analysis |
| Fonts | [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) (display) + [Geist](https://vercel.com/font) (body) |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/yaanica.git
cd yaanica

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
npm start
```

---

## 📂 Project Structure

```
yaanica/
├── public/
│   ├── catalog_images/       # Product images (one folder per product ID)
│   ├── brand_logo.svg        # Vector brand mark
│   └── *.png                 # Featured product hero images
├── src/
│   ├── app/
│   │   ├── globals.css       # Design tokens, theme variables, animations
│   │   ├── layout.tsx        # Root layout with fonts, metadata, viewport
│   │   ├── page.tsx          # Server component — data fetching, page assembly
│   │   └── icon.svg          # Favicon
│   ├── components/
│   │   ├── ProductGridClient.tsx  # Masonry grid + category filter + polaroid gallery
│   │   ├── ProductModal.tsx       # Product detail overlay with image carousel
│   │   ├── CartDrawer.tsx         # Slide-out shopping bag
│   │   ├── CartContext.tsx        # Cart state with localStorage persistence
│   │   ├── CartButton.tsx         # Floating bag button
│   │   ├── BrandLogo.tsx          # SVG brand mark component
│   │   ├── ThemeToggle.tsx        # Midnight ↔ Silver theme switch
│   │   ├── ScrollReveal.tsx       # Scroll-triggered entrance animations
│   │   └── MotionConfigProvider.tsx  # Respects prefers-reduced-motion
│   └── lib/
│       └── products.ts       # CSV parser, category derivation, image dimensions
├── products.csv               # Product catalog data
├── DESIGN.md                  # Visual system rules and constraints
├── PRODUCT.md                 # Brand personality and UX principles
└── GEMINI.md                  # AI assistant context pointer
```

---

## 🎨 Design System

The visual identity is documented in [`DESIGN.md`](./DESIGN.md) and [`PRODUCT.md`](./PRODUCT.md).

### Palette

| Token | Hex | Role |
|-------|-----|------|
| Dark Blue (Midnight) | `#0D243B` | Primary background |
| Sky Blue | `#A7CADF` | Interactive hover states |
| Blue Jeans | `#325978` | Secondary accents, active filters |
| Silver Stars | `#B8C3C7` | Body text, metadata |
| Black Cherry | `#730F1A` | One CTA per viewport (Add to Bag) |

### Core Rules

- **The Black Cherry Rule** — Cherry-red appears on at most ONE interactive element per viewport
- **No shadows, no scale transforms, no bounce easing** — Elevation is communicated through borders and layering
- **Magazine editorial layout** — No two product presentations are identical
- **`ease-decisive`** — Custom easing `cubic-bezier(0.16, 1, 0.3, 1)` for all transitions

---

## 📦 Product Data

Products are driven by `products.csv` with this schema:

```
id, retailer_id, name, description, price, availability
```

### Category Derivation

Categories are automatically derived from the `retailer_id` prefix:

| Prefix | Category |
|--------|----------|
| `YAED` | Danglers |
| `YAES` | Studs |
| `YABR` | Bracelets |
| `YANE` | Necklaces |
| `YANS` | Necklace Sets |

Products without a retailer ID fall back to name-based keyword matching.

### Image Setup

Each product's images go in `public/catalog_images/{product_id}/`:
- `{id}_1.jpg`, `{id}_2.jpg` — Product photos
- `{id}_hero.png` — Transparent PNG for the polaroid pop-out effect (optional)

Image dimensions are read at build time using `image-size` to compute natural aspect ratios for the masonry layout.

---

## 📄 License

This is a private project. All rights reserved.

---

<p align="center">
  <sub>Built with 🦋 for Yaanica</sub>
</p>
