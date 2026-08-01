const express = require("express");

const router = express.Router();

const brandController = require("../controllers/brand.controller");

const upload = require("../middlewares/upload.middleware");

const { authMiddleware } = require("../middlewares/auth.middleware");

const { authorizeRoles } = require("../middlewares/role.middleware");

const { validate } = require("../middlewares/validate.middleware");

const {
  createBrandValidator,
  updateBrandValidator,
  updateBrandStatusValidator,
} = require("../validators/brand.validator");

/**
 * @swagger
 * tags:
 *   name: Brands
 *   description: Brand management
 */

/**
 * @swagger
 * /brands:
 *   post:
 *     summary: Create brand
 *     tags: [Brands]
 *     security:
 *       - bearerAuth: []
 */
router.post(
  "/",
  authMiddleware,
  authorizeRoles("admin"),
  upload.single("logo"),
  createBrandValidator,
  validate,
  brandController.createBrand,
);

/**
 * @swagger
 * /brands:
 *   get:
 *     summary: Get all brands
 *     tags: [Brands]
 */
router.get("/", brandController.getBrands);

/**
 * @swagger
 * /brands/{id}:
 *   get:
 *     summary: Get single brand
 *     tags: [Brands]
 */
router.get("/:id", brandController.getBrand);

/**
 * @swagger
 * /brands/{id}:
 *   patch:
 *     summary: Update brand
 *     tags: [Brands]
 *     security:
 *       - bearerAuth: []
 */
router.patch(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  upload.single("logo"),
  updateBrandValidator,
  validate,
  brandController.updateBrand,
);

/**
 * @swagger
 * /brands/{id}/status:
 *   patch:
 *     summary: Update brand status
 *     tags: [Brands]
 *     security:
 *       - bearerAuth: []
 */
router.patch(
  "/:id/status",
  authMiddleware,
  authorizeRoles("admin"),
  updateBrandStatusValidator,
  validate,
  brandController.updateBrandStatus,
);

/**
 * @swagger
 * /brands/{id}:
 *   delete:
 *     summary: Delete brand
 *     tags: [Brands]
 *     security:
 *       - bearerAuth: []
 */
router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  brandController.deleteBrand,
);

module.exports = router;
