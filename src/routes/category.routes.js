const express = require("express");

const router = express.Router();

const categoryController = require("../controllers/category.controller");

const upload = require("../middlewares/upload.middleware");

const { authMiddleware } = require("../middlewares/auth.middleware");

const { authorizeRoles } = require("../middlewares/role.middleware");

const { validate } = require("../middlewares/validate.middleware");

const {
  createCategoryValidator,
  updateCategoryValidator,
  updateCategoryStatusValidator,
} = require("../validators/category.validator");

/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: Category management
 */

/**
 * @swagger
 * /categories:
 *   post:
 *     summary: Create category
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               parent:
 *                 type: string
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Category created successfully
 */
router.post(
  "/",
  authMiddleware,
  authorizeRoles("admin"),
  upload.single("image"),
  createCategoryValidator,
  validate,
  categoryController.createCategory,
);

/**
 * @swagger
 * /categories:
 *   get:
 *     summary: Get all categories
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: Categories fetched successfully
 */
router.get("/", categoryController.getCategories);

/**
 * @swagger
 * /categories/tree:
 *   get:
 *     summary: Get category tree
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: Category tree fetched successfully
 */
router.get("/tree", categoryController.getCategoryTree);

/**
 * @swagger
 * /categories/{id}:
 *   get:
 *     summary: Get single category
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Category fetched successfully
 */
router.get("/:id", categoryController.getCategory);

/**
 * @swagger
 * /categories/{id}:
 *   patch:
 *     summary: Update category
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 */
router.patch(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  upload.single("image"),
  updateCategoryValidator,
  validate,
  categoryController.updateCategory,
);

/**
 * @swagger
 * /categories/{id}/status:
 *   patch:
 *     summary: Update category status
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 */
router.patch(
  "/:id/status",
  authMiddleware,
  authorizeRoles("admin"),
  updateCategoryStatusValidator,
  validate,
  categoryController.updateCategoryStatus,
);

/**
 * @swagger
 * /categories/{id}:
 *   delete:
 *     summary: Delete category
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 */
router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  categoryController.deleteCategory,
);

module.exports = router;
