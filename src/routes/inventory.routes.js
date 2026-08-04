const express = require("express");

const router = express.Router();

const inventoryController = require("../controllers/inventory.controller");

const { authMiddleware } = require("../middlewares/auth.middleware");

const { authorizeRoles } = require("../middlewares/role.middleware");

/**
 * @swagger
 * tags:
 *   name: Inventory
 *   description: Inventory management
 */

/**
 * @swagger
 * /inventory/increase:
 *   post:
 *     summary: Increase product stock (Admin)
 *     tags: [Inventory]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *               - amount
 *             properties:
 *               productId:
 *                 type: string
 *               amount:
 *                 type: number
 */
router.post(
  "/increase",
  authMiddleware,
  authorizeRoles("admin"),
  inventoryController.increaseStock,
);

/**
 * @swagger
 * /inventory/decrease:
 *   post:
 *     summary: Decrease product stock (Admin)
 *     tags: [Inventory]
 */
router.post(
  "/decrease",
  authMiddleware,
  authorizeRoles("admin"),
  inventoryController.decreaseStock,
);

/**
 * @swagger
 * /inventory:
 *   get:
 *     summary: Get inventory history (Admin)
 *     tags: [Inventory]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: productId
 *         schema:
 *           type: string
 */
router.get(
  "/",
  authMiddleware,
  authorizeRoles("admin"),
  inventoryController.getInventoryHistory,
);

module.exports = router;
