# CommerceCore API

<p align="center">
  <b>An e-commerce backend foundation built with Node.js, Express.js and MongoDB</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-Backend-green">
  <img src="https://img.shields.io/badge/Express.js-Framework-black">
  <img src="https://img.shields.io/badge/MongoDB-Database-green">
  <img src="https://img.shields.io/badge/Mongoose-ODM-red">
  <img src="https://img.shields.io/badge/JWT-Authentication-orange">
  <img src="https://img.shields.io/badge/Swagger-Documentation-blue">
</p>

---

## Overview

CommerceCore is a Node.js and Express REST API project for an online store. Its current scope focuses on authentication, product and category management, and product variants.

The repository is an evolving project foundation, not a claim of production readiness. Shopping cart, order processing, discounts, automated tests, and deployment hardening remain future work.

## Implemented scope

### Authentication
- User registration and login
- JWT-based authentication
- Password hashing with bcrypt
- Role-based authorization and protected routes

### Product management
- Product creation, update, and deletion
- Product image upload
- Product status management
- Filtering and pagination
- Category and brand relationships
- Inventory-related fields

### Product variants
- Variant creation, update, and deletion
- SKU generation
- Variant pricing and stock fields
- Attribute-based variations

### Categories
- Category creation, update, and deletion
- Category image upload
- Parent-child category structure
- Category tree generation
- Active/inactive status

### Planned
- Shopping cart
- Order management
- Discount codes
- Product reviews and wishlist
- Redis caching
- Docker deployment
- Automated tests

## Tech stack

| Technology | Purpose |
|---|---|
| Node.js | Runtime |
| Express.js | HTTP framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Multer | File uploads |
| express-validator | Request validation |
| Swagger | API documentation |

## Project structure

```text
src/
├── controllers/
├── models/
├── routes/
├── middlewares/
├── validators/
├── docs/
├── utils/
└── app.js

server.js
```

## API overview

Swagger UI is available at:

```text
http://localhost:8080/api-docs
```

Main route groups currently documented:

| Module | Base path |
|---|---|
| Authentication | `/api/auth` |
| Products | `/api/products` |
| Variants | `/api/products/:productId/variants` |
| Categories | `/api/categories` |

Refer to the Swagger UI for the request schemas and available operations.

## Getting started

### 1. Clone

```bash
git clone https://github.com/IBush-8/ecommerce-api.git
cd ecommerce-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file:

```env
PORT=8080
MONGO_URI=mongodb://127.0.0.1:27017/8shop
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRE=7d
```

Never commit real credentials or production secrets to the repository.

### 4. Run

The current package script provides:

```bash
npm run dev
```

## Security notes

The project includes password hashing, JWT authentication, role checks, request validation, and protected routes. These features do not by themselves establish production readiness; deployment security, automated tests, operational monitoring, and a full review are still necessary.

## Author

**IBush-8** — [GitHub](https://github.com/IBush-8) · [Portfolio](https://ibush8-portfolio.onrender.com)
