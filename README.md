# PATTERN // MERN E-Commerce Platform

A modular full-stack e-commerce web application built with **MongoDB, Express.js, React (Vite + TypeScript), Node.js**, **JWT HTTP-only cookie authentication**, and **Razorpay Test-Mode Checkout**.

---

## Core Features

1. **User Authentication & Role-Based Access**
   - Registration and login with bcrypt password hashing and HTTP-only JWT cookies.
   - Separate **Customer** and **Admin** roles enforced on both React Router guards (`GuestRoute`, `ProtectedRoute`, `AdminRoute`) and Express API middleware.
   - Unauthenticated visitors view the editorial landing page (`/`) and are directed to authenticate before accessing catalog/checkout workflows.

2. **Admin Panel (`/admin`)**
   - Role-gated admin operations console (`PATTERN // OPS`) for administrators.
   - Live metrics dashboard (revenue, order totals, catalog SKU count, pending orders).
   - Full **Add, Edit, and Delete Product** CRUD with category, price, stock, description, and image URL or Cloudinary file upload.
   - Order ledger inspection with order status transitions (`pending` → `confirmed` → `shipped` → `delivered` / `cancelled`).

3. **Shop & Product Details (`/products`, `/products/:id`)**
   - Search by keyword, filter by discipline/category and min/max price, and sort by newest, price, or alphabetical order.
   - Editorial 60/40 product detail view with stock status indicators, quantity selector, and direct Add to Bag / Buy Now actions.

4. **Shopping Bag (`/cart` & Slide-Over Drawer)**
   - Persistent server-synced cart with quantity increment/decrement, item removal, free-shipping progress bar, and bag clear confirmation dialog.

5. **Checkout & Razorpay Sandbox Payment (`/checkout`, `/payment-confirmation`)**
   - Shipping address validation pre-filled from the saved customer profile.
   - Server-calculated Razorpay order creation, Razorpay Checkout modal integration in **Test Mode**, HMAC signature verification, and persistent order/payment storage in MongoDB.

6. **Customer Profile & My Orders (`/account`, `/account/orders`)**
   - Customer dossier page to update name and default shipping address.
   - Order history list and detailed receipt views displaying live fulfillment status, Razorpay payment/order IDs, and itemized breakdowns.

---

## Technology Stack

- **Frontend:** React 19, Vite, TypeScript + JSX, Tailwind CSS v4, React Router v7, GSAP + ScrollTrigger, Framer Motion, Lucide Icons, Axios
- **Backend:** Node.js, Express.js, Mongoose, Zod, JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `helmet`, `cors`, `cookie-parser`
- **Payments & Media:** Razorpay Checkout (Test/Sandbox Mode), Cloudinary + Multer

---

## Project Structure

```text
ecommerce/
├── client/          # React + Vite + TypeScript storefront & admin UI
├── server/          # Node.js + Express + MongoDB REST API
└── README.md
```

---

## Local Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- MongoDB Atlas URI (or local MongoDB instance)
- Razorpay Test/Sandbox Key ID & Secret

### 1. Backend Configuration & Start

```bash
cd server
npm install
```

Create `server/.env` with the required environment variables listed below, then start the API server:

```bash
npm run dev      # Development with nodemon (http://localhost:5000)
# or
npm start        # Production mode
```

### 2. Frontend Configuration & Start

```bash
cd client
npm install
npm run dev      # Starts Vite dev server at http://localhost:5173
```

Other frontend scripts:

```bash
npm run build    # Production bundle output to client/dist
npx tsc --noEmit # TypeScript type verification
```

---

## Required Environment Variables

Configure these keys in `server/.env` before starting the backend:

| Variable | Description | Example |
|---|---|---|
| `PORT` | Backend HTTP port | `5000` |
| `NODE_ENV` | Runtime mode (`development` / `production`) | `development` |
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://<user>:<pass>@cluster.mongodb.net/ecommerce` |
| `JWT_SECRET` | Secret key used to sign JWT tokens | `your_super_secret_jwt_key` |
| `JWT_EXPIRES_IN` | Token expiration lifetime | `7d` |
| `CLIENT_URL` | Frontend origin allowed for CORS & cookies | `http://localhost:5173` |
| `RAZORPAY_KEY_ID` | Razorpay Sandbox/Test Key ID | `rzp_test_xxxxxxxxxxxxx` |
| `RAZORPAY_KEY_SECRET` | Razorpay Sandbox/Test Key Secret | `your_razorpay_test_secret` |
| `RAZORPAY_WEBHOOK_SECRET` | Optional webhook verification secret | `your_webhook_secret` |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name for uploaded images | `your_cloud_name` |
| `CLOUDINARY_API_KEY` | Cloudinary API key | `your_api_key` |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret | `your_api_secret` |

Optional frontend environment override in `client/.env`:

| Variable | Description | Default |
|---|---|---|
| `VITE_API_URL` | Base URL for backend API requests | `http://localhost:5000/api` |

---

## Razorpay Test Mode

All transactions run in **Razorpay Test/Sandbox Mode**. No real funds are charged; test UPI IDs or Razorpay test cards may be used during checkout verification.
