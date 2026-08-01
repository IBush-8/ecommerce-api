const express = require("express");

const router = express.Router();

const categoryController = require("../controllers/category.controller");

const upload = require("../middlewares/upload.middleware");

const {
  authMiddleware
} = require("../middlewares/auth.middleware");

const {
  authorizeRoles
} = require("../middlewares/role.middleware");

const {
  validate
} = require("../middlewares/validate.middleware");


const {
  createCategoryValidator,
  updateCategoryValidator,
  updateCategoryStatusValidator
} = require("../validators/category.validator");



router.post(
  "/",
  authMiddleware,
  authorizeRoles("admin"),
  upload.single("image"),
  createCategoryValidator,
  validate,
  categoryController.createCategory
);



router.get(
  "/",
  categoryController.getCategories
);



router.get(
  "/tree",
  categoryController.getCategoryTree
);



router.get(
  "/:id",
  categoryController.getCategory
);



router.patch(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  upload.single("image"),
  updateCategoryValidator,
  validate,
  categoryController.updateCategory
);



router.patch(
  "/:id/status",
  authMiddleware,
  authorizeRoles("admin"),
  updateCategoryStatusValidator,
  validate,
  categoryController.updateCategoryStatus
);



router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  categoryController.deleteCategory
);



module.exports = router;