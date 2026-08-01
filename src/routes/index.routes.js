const express = require("express");

const router = express.Router();

const productRoutes = require("./product.routes");
const authRoutes = require("./auth.routes");
const categoryRoutes = require("./category.routes");
const brandRoutes = require("./brand.routes")


router.use("/products", productRoutes);

router.use("/auth", authRoutes);

router.use("/categories", categoryRoutes);

router.use("/brands",brandRoutes)

module.exports = router;
