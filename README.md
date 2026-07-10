# E-Commerce REST API Backend

A secure REST API backend for an e-commerce platform, supporting user authentication, a product catalog, and shopping cart / checkout functionality.

## Features

- **Authentication** — JWT-based register/login with bcrypt password hashing (12 salt rounds).
- **Product catalog** — browse, search, and filter products by category; admin-only product creation.
- **Shopping cart** — add/remove items, view running total.
- **Checkout** — transactional order placement that validates stock, decrements inventory, and clears the cart atomically (no overselling, no partial orders).
- **Security hardening**:
  - Parameterized SQL queries throughout (`mysql2` prepared statements) to prevent SQL injection.
  - `express-validator` input validation on every mutating route.
  - `helmet` for secure HTTP headers.
  - Rate limiting on the `/api` namespace to slow brute-force attempts.
  - Role-based access control (`customer` vs `admin`) via JWT claims.

## Tech Stack

Node.js · Express · MySQL (`mysql2`) · JWT · bcrypt · express-validator · helmet

## Getting Started

### Prerequisites
- Node.js 18+
- MySQL 8+

### Setup

```bash
git clone https://github.com/<your-username>/ecommerce-rest-api-backend.git
cd ecommerce-rest-api-backend
npm install
cp .env.example .env   # then fill in your DB credentials and a JWT secret
mysql -u root -p < schema.sql
npm run dev
```

The API will be running at `http://localhost:5000`.

## API Overview

| Method | Endpoint                    | Auth        | Description                     |
|--------|------------------------------|-------------|----------------------------------|
| POST   | `/api/auth/register`         | —           | Create an account               |
| POST   | `/api/auth/login`            | —           | Log in, receive a JWT           |
| GET    | `/api/products`              | —           | List products (supports `?category=` & `?search=`) |
| GET    | `/api/products/:id`          | —           | Get a single product            |
| POST   | `/api/products`              | Admin       | Create a product                |
| GET    | `/api/cart`                  | User        | View cart contents + total      |
| POST   | `/api/cart/items`             | User        | Add/update an item in the cart  |
| DELETE | `/api/cart/items/:productId` | User        | Remove an item from the cart    |
| POST   | `/api/cart/checkout`         | User        | Place an order from the cart    |

All authenticated routes expect `Authorization: Bearer <token>`.

## Project Structure

```
src/
  config/db.js          # MySQL connection pool
  middleware/            # auth, error handling
  models/                 # parameterized DB queries
  controllers/            # request/response logic
  routes/                 # route definitions + validation
server.js                # entry point
schema.sql                # DB schema + seed data
```

## Notes

This project was built to practice secure backend patterns — parameterized queries, transactional checkout logic, and layered validation — commonly required in production e-commerce systems.
