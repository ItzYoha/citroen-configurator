# Citroën 3D Vehicle Configurator

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/3D-Three.js-000000?style=flat-square&logo=threedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

An interactive 3D web vehicle configurator built with **React 19**, **TypeScript**, **Three.js**, **Vite**, and **Tailwind CSS v4**. Users can explore vehicle variants, switch exterior paint colors, toggle exterior and interior features, review real-time pricing, and generate a printable configuration summary across desktop and mobile viewports.

---

## Key Features

- **Interactive 3D Vehicle Viewer (`CarViewer`):** Powered by **Three.js** with camera/view controls (`FloatingControllers`) and color updates.
- **Variant & Trim Selection:** Dynamically loads vehicle variant schemas (`public/data/variants.json`) and recalculates base pricing.
- **Color, Exterior & Interior Customization:** Switch body colors (`ColorSelector`) and toggle categorized feature packs (`public/data/features.json`).
- **Live Pricing & Printable Summary:** Computes total configured price in real time (`PriceSummary`) with a dedicated printable layout (`PriceSummaryPrintLayout`).
- **Responsive Desktop & Mobile UX:** Dedicated collapsible desktop sidebar (`Sidebar`) plus mobile drawer and floating controls (`MobileSidebar`, `FloatingControls`).

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite 8 |
| **3D Rendering** | Three.js |
| **Styling** | Tailwind CSS v4 |
| **Linting** | ESLint 10, `typescript-eslint` |

---

## Project Structure

```text
citroen-configurator/
├── public/
│   └── data/
│       ├── variants.json            # Vehicle trim/variant catalog
│       └── features.json            # Categorized feature & option schemas
└── src/
    ├── ConfiguratorPage.tsx         # Main configurator state & layout
    ├── components/
    │   ├── car/                     # Three.js CarViewer, ColorSelector, FloatingControllers
    │   ├── common/                  # PageLoader, PriceSummary, PriceSummaryPrintLayout
    │   ├── features/                # FeatureSelector
    │   ├── layout/                  # Header, Sidebar, MobileSidebar
    │   ├── Mobile/                  # Mobile FloatingControls
    │   └── variants/                # VariantSelector
    └── data/                        # Type definitions & accessory/color/variant configs
```

---

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/ItzYoha/citroen-configurator.git
cd citroen-configurator

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Build for production
npm run build
```

---

## Disclaimer & License

This is an unofficial educational/portfolio UI concept and is not affiliated with or endorsed by Citroën or Stellantis.

Licensed under the [MIT License](./LICENSE).
