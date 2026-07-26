const express = require("express");
const productController = require("../controllers/product.controller");
const upload = require("../middlewares/upload.middleware");

const router = express.Router();

router.get("/", productController.getProducts);
router.get("/:id",productController.getProduct)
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
router.delete(
  "/:id",
  productController.deleteProduct
);
module.exports = router;
