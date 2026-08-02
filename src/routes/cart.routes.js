const express = require("express");

const router = express.Router();

const cartController = require("../controllers/cart.controller");

const {
  authMiddleware
} = require("../middlewares/auth.middleware");

const {
  validate
} = require("../middlewares/validate.middleware");


const {
  addToCartValidator,
  updateCartValidator,
  removeCartItemValidator,
  applyCouponValidator
} = require("../validators/cart.validator");



/**
 * @swagger
 * tags:
 *   name: Cart
 *   description: Shopping cart operations
 */


/**
 * @swagger
 * /cart/add:
 *   post:
 *     summary: Add product to cart
 *     tags: [Cart]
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
 *             properties:
 *               productId:
 *                 type: string
 *               variantId:
 *                 type: string
 *               quantity:
 *                 type: number
 */
router.post(
  "/add",
  authMiddleware,
  addToCartValidator,
  validate,
  cartController.addToCart
);



/**
 * @swagger
 * /cart:
 *   get:
 *     summary: Get user cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/",
  authMiddleware,
  cartController.getCart
);



/**
 * @swagger
 * /cart/update:
 *   patch:
 *     summary: Update cart item quantity
 *     tags: [Cart]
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
 *               - quantity
 *             properties:
 *               productId:
 *                 type: string
 *               variantId:
 *                 type: string
 *               quantity:
 *                 type: number
 */
router.patch(
  "/update",
  authMiddleware,
  updateCartValidator,
  validate,
  cartController.updateCartItem
);



/**
 * @swagger
 * /cart/remove:
 *   delete:
 *     summary: Remove item from cart
 *     tags: [Cart]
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
 *             properties:
 *               productId:
 *                 type: string
 *               variantId:
 *                 type: string
 */
router.delete(
  "/remove",
  authMiddleware,
  removeCartItemValidator,
  validate,
  cartController.removeCartItem
);



/**
 * @swagger
 * /cart/clear:
 *   delete:
 *     summary: Clear cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 */
router.delete(
  "/clear",
  authMiddleware,
  cartController.clearCart
);



/**
 * @swagger
 * /cart/coupon:
 *   post:
 *     summary: Apply coupon to cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - couponId
 *             properties:
 *               couponId:
 *                 type: string
 */
router.post(
  "/coupon",
  authMiddleware,
  applyCouponValidator,
  validate,
  cartController.applyCoupon
);



/**
 * @swagger
 * /cart/coupon:
 *   delete:
 *     summary: Remove coupon from cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 */
router.delete(
  "/coupon",
  authMiddleware,
  cartController.removeCoupon
);



module.exports = router;