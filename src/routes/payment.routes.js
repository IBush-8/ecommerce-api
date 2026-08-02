const express = require("express");

const router = express.Router();

const paymentController = require("../controllers/payment.controller");

const { authMiddleware } = require("../middlewares/auth.middleware");

const { authorizeRoles } = require("../middlewares/role.middleware");

const { validate } = require("../middlewares/validate.middleware");

const { createPaymentValidator } = require("../validators/payment.validator");

/**
 * @swagger
 * tags:
 *   name: Payments
 *   description: Payment management
 */

/**
 * @swagger
 * /payments/create:
 *   post:
 *     summary: Create payment for order
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - orderId
 *             properties:
 *               orderId:
 *                 type: string
 */
router.post(
  "/create",
  authMiddleware,
  createPaymentValidator,
  validate,
  paymentController.createPayment,
);

/**
 * @swagger
 * /payments/{id}:
 *   get:
 *     summary: Get payment details
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 */
router.get("/:id", authMiddleware, paymentController.getPayment);

/**
 * @swagger
 * /payments:
 *   get:
 *     summary: Get all payments (Admin)
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/",
  authMiddleware,
  authorizeRoles("admin"),
  paymentController.getAllPayments,
);

module.exports = router;
