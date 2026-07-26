# 🛒 CommerceCore API

<p align="center">
  <b>A scalable and production-ready e-commerce backend API</b>
  <br>
  Built with Node.js, Express.js and MongoDB
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-Backend-green">
  <img src="https://img.shields.io/badge/Express.js-Framework-black">
  <img src="https://img.shields.io/badge/MongoDB-Database-green">
  <img src="https://img.shields.io/badge/JWT-Authentication-orange">
</p>

---

## 📌 About The Project

**CommerceCore API** is a backend system for modern e-commerce platforms.

The goal of this project is to provide a clean, scalable and secure API that handles:

- User authentication
- Product management
- Inventory control
- Shopping cart
- Order processing
- Discount management

The project is designed with real-world business logic and follows professional backend development practices.

---

# ✨ Features

## 🔐 Authentication

- JWT authentication
- Secure password hashing
- Role-based authorization
- Admin / Customer permissions


## 📦 Product Management

- Create products
- Update products
- Delete products
- Product categories
- Product filtering
- Inventory tracking


## 🛒 Shopping Cart

- Add products
- Remove products
- Update quantities
- Calculate cart totals


## 📋 Order Management

- Create orders
- Track order status
- Manage customer orders
- Admin order dashboard


## 🎟️ Discount System

- Discount codes
- Percentage discounts
- Fixed discounts
- Expiration handling


---

# 🏗️ Project Architecture
src
│
├── controllers
│ └── Handle HTTP requests
│
├── models
│ └── Database schemas
│
├── routes
│ └── API endpoints
│
├── middleware
│ └── Authentication & validation
│
├── utils
│ └── Helper functions
│
└── app.js
server.js


---

# 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Runtime |
| Express.js | Backend Framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| bcrypt | Password Security |
| Git | Version Control |

---

# ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/IBush-8/ecommerce-api.git

Install Dependencies
npm install

Environment Setup
PORT=5000
MONGO_URI=
JWT_SECRET=

Run Project
Development:
npm run dev
Production:
npm start

👨‍💻 Author
IBush-8

Backend Developer building scalable web systems.
