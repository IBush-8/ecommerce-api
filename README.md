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
  <img src="https://img.shields.io/badge/Mongoose-ODM-red">
  <img src="https://img.shields.io/badge/JWT-Authentication-orange">
  <img src="https://img.shields.io/badge/Swagger-Documentation-blue">
</p>

---

# 📌 About The Project

**CommerceCore API** is a modern and scalable e-commerce backend system built with Node.js, Express.js, and MongoDB.

The project provides a strong backend foundation for online stores by implementing real-world business logic, clean architecture, secure authentication, and scalable API design.

CommerceCore is designed to be connected with any frontend application including:

- React
- Next.js
- Vue.js
- Mobile applications

The main goal of this project is building a maintainable and production-ready backend following professional development practices.

---

# ✨ Features

## 🔐 Authentication & Authorization

- User registration
- User login
- JWT based authentication
- Secure password hashing using bcrypt
- Role-based authorization
- Admin and customer permissions
- Protected routes
- Authentication middleware

---

## 📦 Product Management

- Create products
- Update products
- Delete products
- Product gallery management
- Product image upload
- Product status management
- Product filtering
- Pagination
- Category relationship
- Brand relationship
- Inventory tracking

---

## 🔀 Product Variant System

CommerceCore supports variable products with different configurations.

Features:

- Create product variants
- Update variants
- Delete variants
- Automatic SKU generation
- Variant price management
- Variant stock management
- Attribute based variations


Example:

```
iPhone 15 Pro

Variants:

- 128GB / Black
- 256GB / Blue
- 512GB / White
```

---

## 🗂 Category Management

- Create categories
- Update categories
- Delete categories
- Category image upload
- Parent-child category structure
- Category tree generation
- Active/inactive categories


Example:

```
Electronics

├── Mobile

└── Laptop
```

---

## 🏷 Brand Management

- Create brands
- Update brands
- Delete brands
- Brand activation
- Product-brand relationship

---

## 🛒 Shopping Cart

Planned features:

- Add products to cart
- Remove products from cart
- Update quantities
- Calculate cart total
- Variant selection

---

## 📋 Order Management

Planned features:

- Create orders
- Track orders
- Update order status
- Customer order history
- Admin order dashboard

---

## 🎟 Discount System

Planned features:

- Discount codes
- Percentage discounts
- Fixed discounts
- Expiration dates
- Usage limits
- Product/category based discounts

---

# 🏗️ Project Architecture

```
src
│
├── controllers
│   └── HTTP request handlers and business logic
│
├── models
│   └── MongoDB schemas using Mongoose
│
├── routes
│   └── API endpoint definitions
│
├── middlewares
│   ├── Authentication
│   ├── Authorization
│   ├── Validation
│   └── Error handling
│
├── validators
│   └── Request validation rules
│
├── docs
│   └── Swagger documentation
│
├── utils
│   └── Helper functions
│
├── uploads
│   └── Uploaded files
│
└── app.js

server.js
```

---

# 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | MongoDB ODM |
| JWT | Authentication |
| bcrypt | Password security |
| Multer | File upload handling |
| Express Validator | Request validation |
| Swagger | API documentation |
| Git | Version control |

---

# 🔌 API Documentation

CommerceCore provides interactive API documentation using Swagger.

After running the project:

```
http://localhost:8080/api-docs
```

Swagger allows developers to:

- View all API endpoints
- Test requests directly
- Send JWT authentication tokens
- Check request formats
- View API responses

---

# 📁 API Modules

## Authentication

Base URL:

```
/api/auth
```

Endpoints:

```
POST   /register

POST   /login
```

---

## Products

Base URL:

```
/api/products
```

Endpoints:

```
GET      /

GET      /:id

POST     /add-product

PATCH    /:id

DELETE   /:id
```

---

## Variants

Base URL:

```
/api/products/:productId/variants
```

Endpoints:

```
POST

GET

PATCH

DELETE
```

---

## Categories

Base URL:

```
/api/categories
```

Endpoints:

```
GET

POST

PATCH

DELETE
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/IBush-8/ecommerce-api.git
```

---

## Install Dependencies

```bash
npm install
```

---

# 🔐 Environment Variables

Create a `.env` file:

```env
PORT=8080

MONGO_URI=mongodb://localhost:27017/8shop

JWT_SECRET=adfijawefnsafij234j900we0u8as0fhanl;@345

JWT_EXPIRE=7d
```

---

# 🚀 Running Project

## Development

```bash
npm run dev
```

## Production

```bash
npm start
```

---

# 🧪 Testing

Recommended tools:

- Postman
- Swagger UI


Testing flow:

```
Register User

↓

Login

↓

Receive JWT Token

↓

Access Protected Routes

↓

Manage Products / Categories
```

---

# 🔒 Security

Implemented security practices:

- Password hashing
- JWT authentication
- Role based access control
- Request validation
- Protected admin routes
- Centralized error handling

---

# 📈 Future Roadmap

- [ ] Brand module
- [ ] Shopping cart
- [ ] Order management
- [ ] Payment gateway
- [ ] Discount engine
- [ ] Product reviews
- [ ] Wishlist system
- [ ] Redis caching
- [ ] Docker deployment
- [ ] Automated testing

---

# 👨‍💻 Author

## IBush-8

Backend Developer focused on building scalable and real-world web systems.

GitHub:

https://github.com/IBush-8

---

# ⭐ Support

If you find this project useful, consider giving it a star ⭐