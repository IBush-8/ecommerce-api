const express = require("express");

const router = express.Router();

const productRoutes = require("./product.routes");
const authRoutes = require("./auth.routes");
const categoryRoutes = require("./category.routes");
const brandRoutes = require("./brand.routes");
const couponRoutes = require("./coupon.routes");
const cartRoutes = require("./cart.routes");
const orderRoutes = require("./order.routes");
const paymentRoutes = require("./payment.routes");
const inventoryRoutes = require("./inventory.routes");

router.use("/products", productRoutes);

router.use("/auth", authRoutes);

router.use("/categories", categoryRoutes);

router.use("/brands", brandRoutes);

router.use("/coupons", couponRoutes);

router.use("/cart", cartRoutes);

router.use("/orders", orderRoutes);

router.use("/payments", paymentRoutes);

router.use("/inventory", inventoryRoutes);

module.exports = router;
