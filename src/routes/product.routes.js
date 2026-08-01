const express = require("express");
const productController = require("../controllers/product.controller");
const variantController = require("../controllers/variant.controller");
const upload = require("../middlewares/upload.middleware");

const { authMiddleware } = require("../middlewares/auth.middleware");
const { authorizeRoles } = require("../middlewares/role.middleware");

const {
  createProductValidator,
  createVariantValidator,
  updateVariantValidator,
} = require("../validators/product.validator");

const { validate } = require("../middlewares/validate.middleware");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Products
 *   description: Product management
 */

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Get all products
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Products fetched successfully
 */
router.get("/", authMiddleware, productController.getProducts);

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Get single product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product fetched successfully
 */
router.get("/:id", authMiddleware, productController.getProduct);

/**
 * @swagger
 * /products/add-product:
 *   post:
 *     summary: Create product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - category
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               category:
 *                 type: string
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *     responses:
 *       201:
 *         description: Product created successfully
 */
router.post(
  "/add-product",
  authMiddleware,
  authorizeRoles("admin"),
  createProductValidator,
  validate,
  upload.array("images", 10),
  productController.createProduct,
);

/**
 * @swagger
 * /products/{id}:
 *   patch:
 *     summary: Update product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 */
router.patch(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  createProductValidator,
  validate,
  upload.array("images", 10),
  productController.updateProduct,
);

/**
 * @swagger
 * /products/{id}/gallery/{imageName}:
 *   delete:
 *     summary: Delete product gallery image
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 */
router.delete(
  "/:id/gallery/:imageName",
  authMiddleware,
  authorizeRoles("admin"),
  productController.deleteProductGalleryImage,
);

/**
 * @swagger
 * /products/{id}:
 *   delete:
 *     summary: Delete product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 */
router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  productController.deleteProduct,
);

/**
 * @swagger
 * tags:
 *   name: Variants
 *   description: Product variant management
 */

/**
 * @swagger
 * /products/{productId}/variants:
 *   post:
 *     summary: Create product variant
 *     tags: [Variants]
 *     security:
 *       - bearerAuth: []
 */
router.post(
  "/:productId/variants",
  authMiddleware,
  authorizeRoles("admin"),
  createVariantValidator,
  validate,
  variantController.createVariant,
);

/**
 * @swagger
 * /products/{productId}/variants:
 *   get:
 *     summary: Get product variants
 *     tags: [Variants]
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/:productId/variants",
  authMiddleware,
  variantController.getVariants,
);

/**
 * @swagger
 * /products/variant/{id}:
 *   get:
 *     summary: Get single variant
 *     tags: [Variants]
 *     security:
 *       - bearerAuth: []
 */
router.get("/variant/:id", authMiddleware, variantController.getVariant);

/**
 * @swagger
 * /products/variant/{id}:
 *   patch:
 *     summary: Update variant
 *     tags: [Variants]
 *     security:
 *       - bearerAuth: []
 */
router.patch(
  "/variant/:id",
  authMiddleware,
  authorizeRoles("admin"),
  updateVariantValidator,
  validate,
  variantController.updateVariant,
);

/**
 * @swagger
 * /products/variant/{id}:
 *   delete:
 *     summary: Delete variant
 *     tags: [Variants]
 *     security:
 *       - bearerAuth: []
 */
router.delete(
  "/variant/:id",
  authMiddleware,
  authorizeRoles("admin"),
  variantController.deleteVariant,
);

module.exports = router;
