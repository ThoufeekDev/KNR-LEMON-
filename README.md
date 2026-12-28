# KNR Lemon and Vegetables — Official Business Website

A modern, responsive, and animated business website for **KNR Lemon and Vegetables** (Vegetable Wholesale & Retail, Punalur Town, Kollam, Kerala, India – 691305).

## Project Structure

```text
Knr Lemon/
├── frontend/                  # React + TypeScript + Vite + Tailwind CSS + Framer Motion
│   ├── public/
│   │   ├── logo.png           # Official KNR transparent logo (dark charcoal + lemon yellow)
│   │   ├── logo-light.png     # Official KNR transparent logo (white + lemon yellow for dark surfaces)
│   │   ├── logo-green.png     # Official KNR transparent logo (deep forest green + lemon yellow)
│   │   ├── favicon.png
│   │   └── images/            # All replaceable hero, service & product photographs
│   └── src/
│       ├── components/        # Modular animated React sections & UI primitives
│       ├── config/business.ts # Centralized business details, phones, email, WhatsApp, map URL
│       ├── data/products.ts   # Product catalog & categories (no invented prices/stock)
│       ├── data/pouches.ts    # Ready-packed mesh/net pouch range (2 kg, 5 kg & custom weights)
│       ├── hooks/             # Custom hooks (active section scroll spy)
│       ├── utils/whatsapp.ts  # Dynamic WhatsApp Business click-to-chat URL generators
│       ├── App.tsx
│       └── main.tsx
│
├── backend/                   # Lightweight future-ready Express + TypeScript scaffold
│   └── src/server.ts          # Health endpoint ready for future MongoDB / enquiry routes
└── README.md
```

## Getting Started (Frontend)

```bash
cd frontend
npm install
npm run dev
```

Build for production:

```bash
cd frontend
npm run build
npm run preview
```

## Easy Customization

- **Business Info, Phones, Email, WhatsApp & Map Pin**: Edit `frontend/src/config/business.ts`.
  Replace `location.mapEmbedUrl` with your exact shop pin embed URL from Google Maps whenever ready.
- **Product Catalogue & Descriptions**: Edit `frontend/src/data/products.ts`.
- **Replace Produce Photos**: Drop your own real photos into `frontend/public/images/` using the same filenames:
  - `hero-produce.jpg`, `about-produce.jpg`, `wholesale-produce.jpg`, `retail-produce.jpg`
  - `lemon.jpg`, `potato.jpg`, `onion.jpg`, `carrot.jpg`, `ginger.jpg`, `tomato.jpg`, `green-chilli.jpg`, `garlic.jpg`, `cabbage.jpg`, `other-vegetables.jpg`
  - `pouch-onion.jpg`, `pouch-garlic.jpg`, `pouch-ginger.jpg` (new ready-packed mesh/net pouch showcase)
