const Product = require("../models/product/Product");
const Inventory = require("../models/product/Inventory");

exports.increaseStock = async (req, res, next) => {
  try {
    const { productId, amount } = req.body;

    const userId = req.user.id;

    const product = await Product.findById(productId);

    if (!product) {
      const error = new Error("Product not found");
      error.statusCode = 404;
      throw error;
    }

    product.stock += amount;

    await product.save();

    const inventory = await Inventory.create({
      product: product._id,
      quantityChange: amount,
      type: "increase",
      reason: "manual",
      createdBy: userId,
    });

    res.status(200).json({
      success: true,
      message: "Stock increased successfully",
      data: {
        product,
        inventory,
      },
    });
  } catch (error) {
    next(error);
  }
};
exports.decreaseStock = async (req, res, next) => {
  try {
    const { productId, amount, reason = "order" } = req.body;

    const userId = req.user.id;

    const product = await Product.findById(productId);

    if (!product) {
      const error = new Error("Product not found");
      error.statusCode = 404;
      throw error;
    }

    if (product.stock < amount) {
      const error = new Error("Not enough stock");

      error.statusCode = 400;
      throw error;
    }

    product.stock -= amount;

    await product.save();

    const inventory = await Inventory.create({
      product: product._id,
      quantityChange: -amount,
      type: "decrease",
      reason,
      createdBy: userId,
    });

    res.status(200).json({
      success: true,
      message: "Stock decreased successfully",
      data: {
        product,
        inventory,
      },
    });
  } catch (error) {
    next(error);
  }
};
exports.getInventoryHistory = async (req, res, next) => {
  try {
    const { productId } = req.query;

    const filter = {};

    if (productId) {
      filter.product = productId;
    }

    const history = await Inventory.find(filter)
      .populate("product", "title stock")
      .populate("createdBy", "username role")
      .sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,
      message: "Inventory history fetched successfully",
      data: history,
    });
  } catch (error) {
    next(error);
  }
};
