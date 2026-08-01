const express = require("express");
const productController = require("../controllers/product.controller");
const variantController = require("../controllers/variant.controller");
const upload = require("../middlewares/upload.middleware");

const router = express.Router();

router.get("/", productController.getProducts);
router.get("/:id", productController.getProduct);
router.post(
  "/add-product",
  upload.array("images", 10),
  productController.createProduct,
);
router.patch(
  "/:id",
  upload.array("images", 10),
  productController.updateProduct,
);
router.delete(
  "/:id/gallery/:imageName",
  productController.deleteProductGalleryImage,
);

router.delete("/:id", productController.deleteProduct);

router.post("/:productId/variants", variantController.createVariant);

router.post("/:productId/variants", variantController.createVariant);

router.get("/:productId/variants", variantController.getVariants);

router.get("/variant/:id", variantController.getVariant);

router.patch("/variant/:id", variantController.updateVariant);

router.delete("/variant/:id", variantController.deleteVariant);

module.exports = router;
