# ◼️ PATTERN — Full-Stack Commerce & Operations Platform

[![React](https://img.shields.io/badge/React-19.3-141413?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.4-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-5.3-141413?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_9.13-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-E84C2B?style=flat-square)](LICENSE)

A production-structured **MERN e-commerce storefront and operations console** featuring an editorial React + TypeScript interface, HTTP-only JWT authentication, interactive product variants, persistent MongoDB bags, transactional Razorpay INR checkout, and multi-service Vercel deployment.

---

## 📸 Preview Showcase

| Customer Landing (`/`) | Product Catalog (`/products`) |
|---|---|
| ![Customer Storefront Landing Page](docs/screenshots/storefront-landing.png) | ![Product Catalog Grid with Filters and Swatches](docs/screenshots/catalog-grid.png) |

| Product Detail (`/products/:id`) | Shopping Bag (`/cart`) |
|---|---|
| ![Product Detail Page with Finish Swatches and Variant Options](docs/screenshots/product-detail.png) | ![Shopping Bag and Order Total Summary](docs/screenshots/shopping-bag.png) |

| Customer Account (`/account`) | Operations Console (`/admin`) |
|---|---|
| ![Customer Account Profile and Address Book](docs/screenshots/account-profile.png) | ![Admin Operations Dashboard and Order Ledger](docs/screenshots/admin-dashboard.png) |

---

## ✨ Features

### 🛍️ Storefront & Product Experience
- **Editorial Storefront (`/`)**: Warm paper palette (`#F7F6F2`), Space Grotesk + Instrument Serif + JetBrains Mono typography, category showcase, flagship hardware specifications, and prioritized hero rendering.
- **Live Catalog Filtering (`/products`)**: Keyword search, category filter tabs (`Electronics`, `Footwear`, `Apparel`, `Accessories`, `Home & Living`), INR min/max price filtering, sorting (`Newest`, `Price`, `Name`), and pagination.
- **Interactive Product Detail (`/products/:id`)**: Multi-angle image gallery, interactive finish swatches and size/switch/edition selectors, stock-capped quantity stepper, 6-digit Indian PIN delivery estimator, and technical specification table.

### 🧺 Shopping Bag, Account & Order History
- **Server-Synced Bag (`/cart` & Slide-Over Drawer)**: Persisted in MongoDB with live stock validation, real-time `₹2,999` complimentary India shipping progress indicator, and confirmation dialog before clearing.
- **Account Ledger (`/account`)**: Inline profile updates, slide-over delivery address drawer supporting multiple addresses, default shipping selection, and direct order history access (`/account/orders`).

### 💳 Security & Razorpay INR Checkout
- **HTTP-Only Cookie Auth**: `bcrypt` password hashing and `HS256` JWT tokens stored in `httpOnly`, `SameSite=Strict` cookies with client route guards (`GuestRoute`, `ProtectedRoute`, `AdminRoute`).
- **Transactional Checkout (`/checkout`, `/payment-confirmation`)**: Server-side order totals computed directly from database prices, Razorpay Checkout modal supporting UPI, RuPay, cards, and netbanking, HMAC-SHA256 verification (`crypto.timingSafeEqual`), and atomic MongoDB transaction stock decrements.
- **API Hardening**: Zod request validation, Helmet headers, origin-aware CORS, IP rate limiting on auth/API endpoints, `100kb` payload caps, and input sanitization against operator injection.

### 🧰 Admin Operations Console (`/admin`)
- **Metrics Overview**: Gross paid revenue, total orders, active products, pending fulfillment count, and recent order feed.
- **Product CRUD + Cloudinary Media**: Create, edit, and remove products using either `http`/`https` image URLs or multipart image uploads (`JPEG`, `PNG`, `WebP` up to `5 MB`) uploaded to Cloudinary.
- **Order Lifecycle Management**: Status filtering and enforced fulfillment transitions (`pending` → `confirmed` / `cancelled`, `confirmed` → `shipped` / `cancelled`, `shipped` → `delivered`).

---

## 🛠️ Tech Stack

- **Frontend:** React 19, TypeScript 7, Vite 8 (Rolldown chunk splitting), Tailwind CSS v4
- **Routing & State:** React Router v7, Context API, Axios (`withCredentials: true`)
- **Motion & UI:** Framer Motion 15, GSAP 3 + ScrollTrigger, Lucide Icons
- **Backend:** Node.js, Express 5, Mongoose 9, Zod 4
- **Auth & Security:** `jsonwebtoken`, `bcrypt`, `cookie-parser`, `helmet`, `cors`, `express-rate-limit`
- **Payments & Storage:** Razorpay Node SDK + Checkout.js, Cloudinary v2 + Multer
- **Deployment:** Vercel Multi-Service Routing (`client` + `server`)

---

## 🏗️ Architecture

Locally, Vite proxies `/api/*` requests to `http://localhost:5000` so authentication cookies stay on a single origin. In production, [`vercel.json`](vercel.json) mounts both services behind one domain using top-level rewrites (`/api/(.*)` → `server`, `/(.*)` → `client`).

```mermaid
flowchart LR
  Browser["React 19 SPA"] -->|"UI & API Requests"| Router["Vite Proxy / Vercel Router"]
  Router -->|"Static SPA"| Client["Client Service (Vite + TypeScript)"]
  Router -->|"/api/*"| Server["Server Service (Express 5)"]
  Server -->|"Mongoose ODM & Transactions"| DB[("MongoDB")]
  Server -->|"Orders, Signatures & Webhooks"| Razorpay["Razorpay"]
  Server -->|"Product Image Uploads"| Cloudinary["Cloudinary"]
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js:** `v18.x` or higher (`npm` included)
- **Database:** MongoDB Atlas cluster or local replica-set MongoDB instance *(required for payment verification transactions)*
- **Razorpay Keys:** Test/Sandbox Key ID & Secret

### Installation

```bash
# Clone the repository
git clone https://github.com/ayushghosh-123/assignment_kryptonix.git
cd assignment_kryptonix

# Install backend dependencies
cd server && npm install

# Install frontend dependencies
cd ../client && npm install
```

### Environment Variables

Create `server/.env` before starting the backend:

```dotenv
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/ecommerce
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173

RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
RAZORPAY_WEBHOOK_SECRET=your_razorpay_webhook_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Optional `client/.env` override when deploying client and server on separate domains (leave unset locally to use Vite's `/api` proxy):

```dotenv
VITE_API_URL=/api
```

### Development Servers

Start the API and storefront in two terminals:

```bash
# Terminal 1 — Express Backend (http://localhost:5000)
cd server
npm run dev
```

```bash
# Terminal 2 — React Storefront (http://localhost:5173)
cd client
npm run dev
```

On first connection to an empty `products` collection, the server seeds initial sample catalog items automatically.

> **Admin Access:** Public registration assigns `role: "customer"`. To access `/admin`, set your user document's `role` to `"admin"` in MongoDB.

### Type Checking, Build & Preview

```bash
cd client

# Verify TypeScript compilation
npx tsc --noEmit

# Build production bundle to client/dist
npm run build

# Preview production bundle locally on http://localhost:4173
npm run preview
```

---

## 📡 API Reference

All endpoints are served under `/api`:

| Domain | Endpoints | Auth |
|---|---|---|
| **Health** | `GET /api/health` | Public |
| **Auth** | `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me` | Public / Cookie JWT |
| **Users** | `GET /api/users/profile`, `PUT /api/users/profile` | Cookie JWT |
| **Products** | `GET /api/products`, `GET /api/products/:id`, `POST /api/products`, `PUT /api/products/:id`, `DELETE /api/products/:id` | Cookie JWT (`POST`/`PUT`/`DELETE` Admin) |
| **Cart** | `GET /api/cart`, `POST /api/cart`, `PATCH /api/cart/:productId`, `DELETE /api/cart/:productId`, `DELETE /api/cart` | Cookie JWT |
| **Orders** | `POST /api/orders/checkout`, `POST /api/orders/verify-payment`, `POST /api/orders/fail-payment`, `GET /api/orders/my-orders`, `GET /api/orders/:id` | Cookie JWT |
| **Payments** | `POST /api/payments/create-order` (Admin), `POST /api/payments/webhook` (Signature Header) | Admin / Webhook |
| **Admin** | `GET /api/admin/dashboard`, `GET /api/admin/orders`, `PATCH /api/admin/orders/:id/status` | Admin JWT |

---

## 🌐 Deployment (Vercel)

[`vercel.json`](vercel.json) configures Vercel Multi-Service mode with two services (`client` + `server`):

1. Connect the repository root (`/`) to Vercel.
2. Add your production environment variables (`NODE_ENV=production`, `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `RAZORPAY_*`, `CLOUDINARY_*`) in **Vercel Project Settings → Environment Variables**.
3. Leave `VITE_API_URL` unset (or `/api`) so browser requests route same-origin through Vercel's `/api/(.*)` rewrite rule.
4. Optionally test both services together locally using `vercel dev`.

---

## 📂 Project Structure

```text
ecommerce/
├── docs/
│   └── screenshots/              # Captured storefront & admin UI screenshots
├── client/
│   ├── src/
│   │   ├── components/           # Cards, Drawers, Route Guards & UI Primitives
│   │   ├── context/              # Global Auth, Cart & Toast State
│   │   ├── layouts/              # Storefront & Admin Layouts
│   │   ├── pages/                # Customer Storefront, Checkout, Profile & Admin Views
│   │   ├── routes/               # React Router Definitions
│   │   ├── services/             # Axios Client & API Service Modules
│   │   ├── types/                # TypeScript Domain Types
│   │   └── utils/                # Formatters, Constants, GSAP & Razorpay Helpers
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── config/               # MongoDB, Cloudinary, Razorpay & Env Config
│   │   ├── constants/            # HTTP Status Constants
│   │   ├── controllers/          # Express Route Handlers
│   │   ├── middleware/           # Auth, Validation, Rate Limiting, Security & Upload
│   │   ├── models/               # Mongoose Schemas (User, Product, Cart, Order, Payment)
│   │   ├── routes/               # Express Route Definitions
│   │   ├── services/             # Business & Transactional Payment Logic
│   │   ├── utils/                # ApiError & Initial Product Seeder
│   │   ├── validators/           # Zod Request Validation Schemas
│   │   ├── app.js                # Serverless Express Entrypoint
│   │   └── server.js             # Local HTTP Server Runner
│   └── package.json
├── .vercelignore
├── LICENSE                       # MIT License
├── vercel.json                   # Multi-Service Vercel Configuration
└── README.md
```

---

## 🗺️ Roadmap

- [x] Customer storefront, catalog filtering, and variant detail views
- [x] HTTP-only JWT authentication and role-based route protection
- [x] Razorpay checkout, HMAC signature verification, and transactional inventory updates
- [x] Admin operations console with Cloudinary image uploads and order transitions
- [x] Multi-service Vercel deployment setup
- [ ] Persist selected color/size variants directly inside cart and order snapshots
- [ ] Add customer product review persistence and webhook-driven database sync
- [ ] Add automated backend integration test suite

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 🔗 Project Links

- **Repository:** [github.com/ayushghosh-123/assignment_kryptonix](https://github.com/ayushghosh-123/assignment_kryptonix)
- **Author:** [Ayush Ghosh](https://github.com/ayushghosh-123)
