const Product = require("../models/product/Product");
const Variant = require("../models/product/Variant");

const slugify = require("slugify");
const path = require("path");
const fs = require("fs").promises;
const ITEM_PER_PAGE = 16;

exports.getProducts = async (req, res, next) => {
  try {
    const { page = 1, category, tag, brand } = req.query;

    const currentPage = Number(page);

    const filter = {};
    filter.status = "active";
    if (category) filter.category = category;
    if (tag) filter.tags = tag;
    if (brand) filter.brand = brand;

    const totalProducts = await Product.countDocuments(filter);

    const products = await Product.find(filter)
      .populate("category", "name slug")
      .populate("brand", "name slug")
      .skip((currentPage - 1) * ITEM_PER_PAGE)
      .limit(ITEM_PER_PAGE);

    if (products.length === 0) {
      return res.status(200).json({
        success: true,
        products: [],
        totalProducts,
        message: "No products found.",
      });
    }
    const totalPages = Math.ceil(totalProducts / ITEM_PER_PAGE);

    res.status(200).json({
      success: true,
      data: products,
      pagination: {
        currentPage,
        totalPages,
        totalProducts,
        hasNextPage: currentPage < totalPages,
        hasPreviousPage: currentPage > 1,
        nextPage: currentPage < totalPages ? currentPage + 1 : null,
        previousPage: currentPage > 1 ? currentPage - 1 : null,
      },
      message: "Products fetched successfully.",
    });
  } catch (error) {
    next(error);
  }
};
exports.getProduct = async (req, res, next) => {
  try {
    const productId = req.params.id;
    const product = await Product.findById(productId)
      .populate("category")
      .populate("brand");
    if (!product) {
      const err = new Error("Product not found");
      err.statusCode = 404;
      throw err;
    }
    res.status(200).json({
      success: true,
      message: "Product fetched successfully.",
      data: product,
    });
  } catch (error) {
    next(error);
  }
};
exports.createProduct = async (req, res, next) => {
  try {
    const {
      title,
      description,
      shortDescription,
      type,
      price,
      stock,
      attributes,
      category,
      brand,
      tags,
    } = req.body;

    if (!title || !description || !category) {
      const error = new Error("Title, description and category are required");
      error.statusCode = 400;
      throw error;
    }

    const gallery = req.files
      ? req.files.map((file) => `/uploads/products/${file.filename}`)
      : [];

    const slug = slugify(title, {
      lower: true,
      strict: true,
    });

    const slugExists = await Product.findOne({
      slug,
    });

    if (slugExists) {
      const error = new Error("Product already exists");

      error.statusCode = 409;
      throw error;
    }

    let parsedAttributes = [];

    let parsedTags = [];

    if (attributes && typeof attributes === "string") {
      try {
        parsedAttributes = JSON.parse(attributes);
      } catch {
        const error = new Error("Invalid attributes format");
        error.statusCode = 400;
        throw error;
      }
    } else {
      parsedAttributes = attributes;
    }
    if (tags) {
      try {
        parsedTags = JSON.parse(tags);
      } catch {
        const error = new Error("Invalid tags format");

        error.statusCode = 400;
        throw error;
      }
    }

    if (type === "simple") {
      if (price === undefined) {
        const error = new Error("Price is required for simple product");

        error.statusCode = 400;
        throw error;
      }

      if (stock === undefined) {
        const error = new Error("Stock is required for simple product");

        error.statusCode = 400;
        throw error;
      }
    }

    if (type === "variable") {
      if (price || stock) {
        const error = new Error(
          "Variable product price and stock must be handled by variants",
        );

        error.statusCode = 400;
        throw error;
      }

      if (!parsedAttributes || parsedAttributes.length === 0) {
        const error = new Error("Variable product requires attributes");

        error.statusCode = 400;
        throw error;
      }
    }

    const product = await Product.create({
      title,
      slug,
      gallery,
      description,
      shortDescription,
      type,
      price: type === "simple" ? Number(price) : undefined,
      stock: type === "simple" ? Number(stock) : 0,
      attributes: type === "variable" ? parsedAttributes : [],
      category,
      brand,
      tags: parsedTags,
    });

    res.status(201).json({
      success: true,

      message: "Product created successfully",

      data: product,
    });
  } catch (error) {
    next(error);
  }
};
exports.updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      const error = new Error("Product not found");
      error.statusCode = 404;
      throw error;
    }

    const {
      title,
      description,
      shortDescription,
      type,
      price,
      stock,
      attributes,
      category,
      brand,
      tags,
    } = req.body;

    let gallery = product.gallery;

    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(
        (file) => `/uploads/products/${file.filename}`,
      );

      gallery = [...gallery, ...newImages];
    }

    let slug = product.slug;

    if (title && title !== product.title) {
      slug = slugify(title, {
        lower: true,
        strict: true,
      });

      const slugExists = await Product.findOne({
        slug,
        _id: {
          $ne: id,
        },
      });

      if (slugExists) {
        const error = new Error("Product already exists");

        error.statusCode = 409;
        throw error;
      }
    }

    let parsedAttributes = product.attributes;

    let parsedTags = product.tags;

    if (attributes) {
      try {
        parsedAttributes = JSON.parse(attributes);
      } catch {
        const error = new Error("Invalid attributes format");

        error.statusCode = 400;
        throw error;
      }
    }
    if (tags) {
      try {
        parsedTags = JSON.parse(tags);
      } catch {
        const error = new Error("Invalid tags format");

        error.statusCode = 400;
        throw error;
      }
    }

    const finalType = type || product.type;

    if (finalType === "simple") {
      if (price === undefined && product.price === undefined) {
        const error = new Error("Price is required for simple product");

        error.statusCode = 400;
        throw error;
      }
    }

    if (finalType === "variable") {
      if (price !== undefined || stock !== undefined) {
        const error = new Error(
          "Variable product price and stock must be handled by variants",
        );

        error.statusCode = 400;
        throw error;
      }
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      {
        title: title ?? product.title,

        slug,

        gallery,

        description: description ?? product.description,

        shortDescription: shortDescription ?? product.shortDescription,

        type: finalType,

        price:
          finalType === "simple" ? Number(price ?? product.price) : undefined,

        stock: finalType === "simple" ? Number(stock ?? product.stock) : 0,

        attributes: finalType === "variable" ? parsedAttributes : [],

        category: category ?? product.category,

        brand: brand ?? product.brand,

        tags: parsedTags,
      },

      {
        new: true,
        runValidators: true,
      },
    );

    res.status(200).json({
      success: true,

      message: "Product updated successfully",

      data: updatedProduct,
    });
  } catch (error) {
    next(error);
  }
};
exports.deleteProductGalleryImage = async (req, res, next) => {
  try {
    const { id, imageName } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      const error = new Error("Product not found");

      error.statusCode = 404;
      throw error;
    }

    const imageIndex = product.gallery.findIndex((image) =>
      image.includes(imageName),
    );

    if (imageIndex === -1) {
      const error = new Error("Image not found in product gallery");

      error.statusCode = 404;
      throw error;
    }

    const imagePath = product.gallery[imageIndex];

    const filePath = path.resolve(process.cwd(), "." + image);
    try {
      await fs.unlink(filePath);
    } catch (error) {
      if (error.code !== "ENOENT") {
        throw error;
      }
    }

    product.gallery.splice(imageIndex, 1);

    await product.save();

    res.status(200).json({
      success: true,

      message: "Image deleted successfully",

      data: {
        gallery: product.gallery,
      },
    });
  } catch (error) {
    next(error);
  }
};
exports.deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      const error = new Error("Product not found");

      error.statusCode = 404;
      throw error;
    }

    if (product.gallery && product.gallery.length > 0) {
      await Promise.all(
        product.gallery.map(async (image) => {
          const filePath = path.resolve(process.cwd(), "." + image);
          try {
            await fs.unlink(filePath);
          } catch (error) {
            if (error.code !== "ENOENT") {
              throw error;
            }
          }
        }),
      );
    }

    await Variant.deleteMany({
      product: id,
    });

    await Product.findByIdAndDelete(id);

    res.status(200).json({
      success: true,

      message: "Product deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
exports.updateProductStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      const error = new Error("Status is required");
      error.statusCode = 400;
      throw error;
    }

    const allowedStatus = ["active", "inactive"];

    if (!allowedStatus.includes(status)) {
      const error = new Error("Invalid product status");
      error.statusCode = 400;
      throw error;
    }

    const product = await Product.findById(id);

    if (!product) {
      const error = new Error("Product not found");
      error.statusCode = 404;
      throw error;
    }

    product.status = status;

    await product.save();

    res.status(200).json({
      success: true,

      message: "Product status updated successfully",

      data: {
        id: product._id,
        status: product.status,
      },
    });
  } catch (error) {
    next(error);
  }
};
