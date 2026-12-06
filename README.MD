# Basic Computer Store — E-Commerce & Service Booking Web App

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
  - Dynamic delivery options: **Store Pickup** (Qattawiya) or **Home Delivery** with automatic governorate-based shipping fee calculation.
  - Multiple payment methods (_Cash on Delivery_, _Vodafone Cash_, _InstaPay_) with tailored post-order payment instructions.
  - Client-side validation (Egyptian mobile format check) and honeypot spam protection.
- **Maintenance & Custom PC Build Booking Form:** Dedicated request form allowing customers to submit repair issues or custom PC build specifications and budgets directly.
- **WhatsApp Order Fulfillment:**
  - Generates a unique reference ID (`O...` for orders, `S...` for services) and opens a pre-formatted WhatsApp message for instant store confirmation.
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
└── apple-touch-icon.png         # iOS home screen icon
```
