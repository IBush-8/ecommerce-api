const Product = require("../models/product/Product");
const Variant = require("../models/product/Variant");

const generateSKU = require("../utils/generateSKU");

exports.createVariant = async (req, res, next) => {
  try {
    const { productId } = req.params;

    const { options, price, stock, image } = req.body;

    const product = await Product.findById(productId);

    if (!product) {
      const error = new Error("Product not found");

      error.statusCode = 404;
      throw error;
    }

    if (product.type !== "variable") {
      const error = new Error("Simple products cannot have variants");

      error.statusCode = 400;
      throw error;
    }

    if (!options || !Array.isArray(options) || options.length === 0) {
      const error = new Error("Variant options are required");

      error.statusCode = 400;
      throw error;
    }

    for (const option of options) {
      const attribute = product.attributes.find(
        (attr) => attr.name === option.attribute,
      );

      if (!attribute) {
        const error = new Error(`${option.attribute} is not available`);

        error.statusCode = 400;
        throw error;
      }

      if (!attribute.values.includes(option.value)) {
        const error = new Error(
          `${option.value} is not valid for ${option.attribute}`,
        );

        error.statusCode = 400;
        throw error;
      }
    }

    if (price === undefined || Number(price) < 0) {
      const error = new Error("Valid price is required");

      error.statusCode = 400;
      throw error;
    }

    if (stock === undefined || Number(stock) < 0) {
      const error = new Error("Valid stock is required");

      error.statusCode = 400;
      throw error;
    }

    const existingVariant = await Variant.findOne({
      product: productId,
      options: {
        $all: options.map((option) => ({
          $elemMatch: {
            attribute: option.attribute,
            value: option.value,
          },
        })),
      },
    });

    if (existingVariant) {
      const error = new Error("This variant already exists");

      error.statusCode = 409;
      throw error;
    }

    const sku = generateSKU("VAR");

    const variant = await Variant.create({
      product: productId,

      sku,

      options,

      price: Number(price),

      stock: Number(stock),

      image: image || null,
    });

    res.status(201).json({
      success: true,

      message: "Variant created successfully",

      data: variant,
    });
  } catch (error) {
    next(error);
  }
};
exports.getVariants = async (req, res, next) => {
  try {
    const { productId } = req.params;

    const product = await Product.findById(productId);

    if (!product) {
      const error = new Error("Product not found");
      error.statusCode = 404;
      throw error;
    }

    const variants = await Variant.find({
      product: productId,
    });

    res.status(200).json({
      success: true,
      message: "Variants fetched successfully",
      data: variants,
    });
  } catch (error) {
    next(error);
  }
};
exports.getVariant = async (req, res, next) => {
  try {
    const { id } = req.params;

    const variant = await Variant.findById(id)
      .populate("product", "title slug");

    if (!variant) {
      const error = new Error("Variant not found");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      message: "Variant fetched successfully",
      data: variant,
    });

  } catch (error) {
    next(error);
  }
};
exports.updateVariant = async (req, res, next) => {
  try {
    const { id } = req.params;

    const {
      options,
      price,
      stock,
      image,
      isActive,
    } = req.body;


    const variant = await Variant.findById(id);


    if (!variant) {
      const error = new Error("Variant not found");
      error.statusCode = 404;
      throw error;
    }


    if (price !== undefined) {
      if (Number(price) < 0) {
        const error = new Error("Invalid price");
        error.statusCode = 400;
        throw error;
      }

      variant.price = Number(price);
    }


    if (stock !== undefined) {
      if (Number(stock) < 0) {
        const error = new Error("Invalid stock");
        error.statusCode = 400;
        throw error;
      }

      variant.stock = Number(stock);
    }


    if (options) {
      if (!Array.isArray(options) || options.length === 0) {
        const error = new Error("Invalid options");
        error.statusCode = 400;
        throw error;
      }

      variant.options = options;
    }


    if (image !== undefined) {
      variant.image = image;
    }


    if (isActive !== undefined) {
      variant.isActive = isActive;
    }


    await variant.save();


    res.status(200).json({
      success: true,
      message: "Variant updated successfully",
      data: variant,
    });


  } catch (error) {
    next(error);
  }
};
exports.deleteVariant = async (req, res, next) => {
  try {
    const { id } = req.params;

    const variant = await Variant.findById(id);

    if (!variant) {
      const error = new Error("Variant not found");
      error.statusCode = 404;
      throw error;
    }

    await Variant.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Variant deleted successfully",
    });

  } catch (error) {
    next(error);
  }
};
