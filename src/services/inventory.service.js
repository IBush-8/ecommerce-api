const Product = require("../models/product/Product");
const Variant = require("../models/product/Variant");
const Inventory = require("../models/product/Inventory");

exports.decreaseProductStock = async ({
  productId,
  variantId,
  amount,
  reason = "order",
  userId,
}) => {
  let item;

  // Variable Product -> Variant stock
  if (variantId) {
    const variant = await Variant.findById(variantId);

    if (!variant) {
      const error = new Error("Variant not found");
      error.statusCode = 404;
      throw error;
    }

    if (variant.stock < amount) {
      const error = new Error("Not enough stock");
      error.statusCode = 400;
      throw error;
    }

    variant.stock -= amount;

    await variant.save();

    item = variant;

    const inventory = await Inventory.create({
      product: productId,
      variant: variant._id,
      quantityChange: -amount,
      type: "decrease",
      reason,
      createdBy: userId,
    });

    return {
      item,
      inventory,
    };
  }

  // Simple Product -> Product stock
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

  item = product;

  const inventory = await Inventory.create({
    product: product._id,
    quantityChange: -amount,
    type: "decrease",
    reason,
    createdBy: userId,
  });

  return {
    item,
    inventory,
  };
};

exports.increaseProductStock = async ({
  productId,
  variantId,
  amount,
  reason = "manual",
  userId,
}) => {
  let item;

  // Variable Product
  if (variantId) {
    const variant = await Variant.findById(variantId);

    if (!variant) {
      const error = new Error("Variant not found");
      error.statusCode = 404;
      throw error;
    }

    variant.stock += amount;

    await variant.save();

    item = variant;

    const inventory = await Inventory.create({
      product: productId,
      variant: variant._id,
      quantityChange: amount,
      type: "increase",
      reason,
      createdBy: userId,
    });

    return {
      item,
      inventory,
    };
  }

  // Simple Product
  const product = await Product.findById(productId);

  if (!product) {
    const error = new Error("Product not found");
    error.statusCode = 404;
    throw error;
  }

  product.stock += amount;

  await product.save();

  item = product;

  const inventory = await Inventory.create({
    product: product._id,
    quantityChange: amount,
    type: "increase",
    reason,
    createdBy: userId,
  });

  return {
    item,
    inventory,
  };
};
