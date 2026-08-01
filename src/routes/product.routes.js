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

router.get("/", authMiddleware, productController.getProducts);
router.get("/:id", authMiddleware, productController.getProduct);
router.post(
  "/add-product",
  authMiddleware,
  authorizeRoles("admin"),createProductValidator,validate,
  upload.array("images", 10),
  productController.createProduct,
);
router.patch(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),createProductValidator,validate,
  upload.array("images", 10),
  productController.updateProduct,
);
router.delete(
  "/:id/gallery/:imageName",
  authMiddleware,
  authorizeRoles("admin"),
  productController.deleteProductGalleryImage,
);

router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  productController.deleteProduct,
);

router.post(
  "/:productId/variants",
  authMiddleware,
  authorizeRoles("admin"),createVariantValidator,validate,
  variantController.createVariant,
);

router.get(
  "/:productId/variants",
  authMiddleware,
  variantController.getVariants,
);

router.get(
  "/variant/:id",
  authMiddleware,
  authorizeRoles,
  variantController.getVariant,
);

router.patch(
  "/variant/:id",
  authMiddleware,
  authorizeRoles("admin"),updateVariantValidator,validate,
  variantController.updateVariant,
);

router.delete(
  "/variant/:id",
  authMiddleware,
  authorizeRoles("admin"),
  variantController.deleteVariant,
);

module.exports = router;
