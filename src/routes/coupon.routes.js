const express = require("express");

const router = express.Router();

const couponController = require("../controllers/coupon.controller");

const { authMiddleware } = require("../middlewares/auth.middleware");

const { authorizeRoles } = require("../middlewares/role.middleware");

const { validate } = require("../middlewares/validate.middleware");

const {
  createCouponValidator,
  updateCouponValidator,
  updateCouponStatusValidator,
} = require("../validators/coupon.validator");

/**
 * @swagger
 * tags:
 *   name: Coupons
 *   description: Coupon management
 */

/**
 * @swagger
 * /coupons:
 *   post:
 *     summary: Create coupon
 *     tags: [Coupons]
 *     security:
 *       - bearerAuth: []
 */
router.post(
  "/",
  authMiddleware,
  authorizeRoles("admin"),
  createCouponValidator,
  validate,
  couponController.createCoupon,
);

/**
 * @swagger
 * /coupons:
 *   get:
 *     summary: Get all coupons
 *     tags: [Coupons]
 */
router.get(
  "/",
  authMiddleware,
  authorizeRoles("admin"),
  couponController.getCoupons,
);

/**
 * @swagger
 * /coupons/{id}:
 *   get:
 *     summary: Get coupon by id
 *     tags: [Coupons]
 */
router.get(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  couponController.getCoupon,
);

/**
 * @swagger
 * /coupons/{id}:
 *   patch:
 *     summary: Update coupon
 *     tags: [Coupons]
 *     security:
 *       - bearerAuth: []
 */
router.patch(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  updateCouponValidator,
  validate,
  couponController.updateCoupon,
);

/**
 * @swagger
 * /coupons/{id}/status:
 *   patch:
 *     summary: Update coupon status
 *     tags: [Coupons]
 *     security:
 *       - bearerAuth: []
 */
router.patch(
  "/:id/status",
  authMiddleware,
  authorizeRoles("admin"),
  updateCouponStatusValidator,
  validate,
  couponController.updateCouponStatus,
);

/**
 * @swagger
 * /coupons/{id}:
 *   delete:
 *     summary: Delete coupon
 *     tags: [Coupons]
 *     security:
 *       - bearerAuth: []
 */
router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  couponController.deleteCoupon,
);

module.exports = router;
