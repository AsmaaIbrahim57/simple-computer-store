# Simple Computer Store — E-Commerce & Service Booking Web App

A fast, responsive, full-Arabic (RTL) e-commerce storefront and service booking demo built for a computer and laptop accessories retail store in Egypt.

Designed with zero heavy frontend frameworks for instant loading, high accessibility, strict security headers, and seamless WhatsApp order fulfillment.

---

## Key Features

- **Full Arabic RTL & Responsive UI:** Clean, accessible interface built with semantic HTML5, modern CSS Grid/Flexbox, and Cairo typography that adapts smoothly across mobile, tablet, and desktop screens.
- **Interactive Product Catalog:**
  - Real-time search filtering by product name.
  - Category chip filters (_Gaming Accessories_, _Laptops & Custom Builds_, _Storage & RAM_, _Cables & Chargers_).
  - Live stock status indicators (_In Stock_ / _Out of Stock_).
- **Product Detail View & Interactive Lightbox:**
  - Hash-based SPA routing (`#p1`, `#p2`, etc.) without page reloads.
  - Multi-image gallery with thumbnail switching.
  - Custom zoomable lightbox supporting mouse wheel zoom, double-click zoom, touch pinch-to-zoom, drag panning, and RTL keyboard arrow navigation.
- **Interactive Slide-Out Shopping Cart & Checkout:**
  - Persistent cart state via `localStorage` with quantity controls and item removal.
  - Dynamic delivery options: **Store Pickup** or **Home Delivery** with automatic governorate-based shipping fee calculation.
  - Multiple payment methods (_Cash on Delivery_, _Vodafone Cash_, _InstaPay_) with tailored post-order payment instructions.
  - Client-side validation (Egyptian mobile format check) and honeypot spam protection.
- **Maintenance & Custom PC Build Booking Form:** Dedicated request form allowing customers to submit repair issues or custom PC build specifications and budgets directly.
- **WhatsApp Order Fulfillment & Local Excel Demo Logger:**
  - Generates a unique reference ID (`O...` for orders, `S...` for services) and opens a pre-formatted WhatsApp message for instant store confirmation.
  - Includes an optional lightweight Python local demo server (`server.py`) that logs orders and maintenance requests directly into a formatted RTL Excel workbook (`Simple_Store_Orders.xlsx`).
- **Store Location & Social Integration:** Embedded Google Maps view using Plus Code (`GMMF+GWQ`), direct navigation link, and social contact icons.
- **Security-First Configuration:** Pre-configured `_headers` file enforcing Content Security Policy (CSP), `X-Frame-Options`, `X-Content-Type-Options`, and strict `Referrer-Policy` for static hosting (e.g., Cloudflare Pages).

---

## Project Structure

```text
├── index.html                   # Main RTL HTML structure (Storefront, Cart Drawer, Product View, Lightbox)
├── style.css                    # Responsive styling, CSS variables, RTL layout, and modals
├── app.js                       # Store configuration, catalog filtering, cart logic, lightbox, and WhatsApp integration
├── _headers                     # Security headers (CSP, HSTS, Frame-Options) for Cloudflare Pages / Netlify
├── favicon.svg                  # Vector store icon
├── favicon-192.png              # Standard web app icon
├── apple-touch-icon.png         # iOS home screen icon
├── server.py                    # (Optional Demo) Zero-dependency Python server to log orders into Excel locally
└── Simple_Store_Orders.xlsx  # (Optional Demo) Pre-formatted RTL Excel tracker for orders & maintenance requests
```

---

## Getting Started

- **Option 1: Static Preview (Frontend Only)**
  - Open index.html directly in any modern browser, or serve the folder using any static file server:

  - Bash
    - python3 -m http.server 8000
    - Then visit http://localhost:8000.

- **Option 2: Demo Mode with Local Excel Order Logging**
  - **Install openpyxl:**
    - Bash
      - python3 -m pip install openpyxl
      - Ensure Simple_Store_Orders.xlsx is closed in Excel/LibreOffice, then run:

    - Bash
      - python3 server.py
      - Visit http://localhost:8000. Any submitted order or maintenance request will automatically append to the Excel sheets alongside opening WhatsApp.

---

## Customization

All store details can be updated from the CONFIG object at the top of app.js:

Store name & currency

WhatsApp business number

Governorate shipping rates

Vodafone Cash & InstaPay account details

Social media links

---

## Deployment

Ready for zero-config static deployment on Cloudflare Pages, GitHub Pages, or Netlify:

Push the repository to GitHub.

Connect the repository to Cloudflare Pages (no build command required; set output directory to /).

---

## Switching From Demo to Actual Data

- Remove `<meta name="robots" content="noindex">`
  from index.html
- Change `isDemo: false` in app.js

## Product Images

Product photos are sourced from Pexels and loaded through its image CDN using compressed, 2000px-wide URLs (`auto=compress`). Several products include multiple images to test the product-detail gallery, thumbnail navigation, scrolling, and zoom. An internet connection is required to load these photos. The images are illustrative catalog references, not proof of the exact model or stock item sold. See `IMAGE-SOURCES.md` for individual source pages and license notes. Replace them with photos of the actual inventory before publishing real products.
