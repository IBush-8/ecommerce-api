const Category = require("../models/product/Category");
const slugify = require("slugify");

exports.createCategory = async (req, res, next) => {
  try {
    const { name, description, parent } = req.body;

    if (!name) {
      const error = new Error("Category name is required");

      error.statusCode = 400;
      throw error;
    }

    const slug = slugify(name, {
      lower: true,
      strict: true,
    });

    const categoryExists = await Category.findOne({
      $or: [{ name }, { slug }],
    });

    if (categoryExists) {
      const error = new Error("Category already exists");

      error.statusCode = 409;
      throw error;
    }

    const image = req.file ? `/uploads/categories/${req.file.filename}` : null;

    if (parent) {
      const parentCategory = await Category.findById(parent);

      if (!parentCategory) {
        const error = new Error("Parent category not found");

        error.statusCode = 404;
        throw error;
      }
    }

    const category = await Category.create({
      name,

      slug,

      description,

      image,

      parent: parent || null,
    });

    res.status(201).json({
      success: true,

      message: "Category created successfully",

      data: category,
    });
  } catch (error) {
    next(error);
  }
};
exports.getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({
      isActive: true,
    })
      .populate("parent", "name slug")
      .sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,

      message: "Categories fetched successfully",

      data: categories,
    });
  } catch (error) {
    next(error);
  }
};

exports.getCategory = async (req, res, next) => {
  try {
    const { id } = req.params;

    const category = await Category.findById(id).populate(
      "parent",
      "name slug",
    );

    if (!category) {
      const error = new Error("Category not found");

      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,

      message: "Category fetched successfully",

      data: category,
    });
  } catch (error) {
    next(error);
  }
};

exports.updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;

    const category = await Category.findById(id);

    if (!category) {
      const error = new Error("Category not found");

      error.statusCode = 404;
      throw error;
    }

    const { name, description, parent } = req.body;

    let slug = category.slug;

    if (name && name !== category.name) {
      slug = slugify(name, {
        lower: true,
        strict: true,
      });

      const exists = await Category.findOne({
        slug,
        _id: {
          $ne: id,
        },
      });

      if (exists) {
        const error = new Error("Category already exists");

        error.statusCode = 409;
        throw error;
      }
    }

    let image = category.image;

    if (req.file) {
      image = `/uploads/categories/${req.file.filename}`;
    }

    if (parent) {
      if (parent === id) {
        const error = new Error("Category cannot be parent of itself");

        error.statusCode = 400;
        throw error;
      }

      const parentCategory = await Category.findById(parent);

      if (!parentCategory) {
        const error = new Error("Parent category not found");

        error.statusCode = 404;
        throw error;
      }
    }

    const updatedCategory = await Category.findByIdAndUpdate(
      id,
      {
        name: name ?? category.name,

        slug,

        description: description ?? category.description,

        image,

        parent: parent ?? category.parent,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    res.status(200).json({
      success: true,

      message: "Category updated successfully",

      data: updatedCategory,
    });
  } catch (error) {
    next(error);
  }
};
const Product = require("../models/product/Product");

exports.deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;

    const category = await Category.findById(id);

    if (!category) {
      const error = new Error("Category not found");

      error.statusCode = 404;
      throw error;
    }

    const productsCount = await Product.countDocuments({
      category: id,
    });

    if (productsCount > 0) {
      const error = new Error(
        "Cannot delete category because products exist in this category",
      );

      error.statusCode = 400;
      throw error;
    }

    await Category.findByIdAndDelete(id);

    res.status(200).json({
      success: true,

      message: "Category deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
exports.updateCategoryStatus = async (req, res, next) => {
  try {
    const { id } = req.params;

    const { isActive } = req.body;

    if (typeof isActive !== "boolean") {
      const error = new Error("isActive must be boolean");

      error.statusCode = 400;
      throw error;
    }

    const category = await Category.findById(id);

    if (!category) {
      const error = new Error("Category not found");

      error.statusCode = 404;
      throw error;
    }

    category.isActive = isActive;

    await category.save();

    res.status(200).json({
      success: true,

      message: "Category status updated successfully",

      data: {
        id: category._id,
        isActive: category.isActive,
      },
    });
  } catch (error) {
    next(error);
  }
};
exports.getCategoryTree = async (req, res, next) => {
  try {
    const categories = await Category.find({
      isActive: true,
    })
      .select("name slug image parent")
      .lean();

    const buildTree = (parentId = null) => {
      return categories
        .filter((category) => String(category.parent) === String(parentId))
        .map((category) => ({
          ...category,

          children: buildTree(category._id),
        }));
    };

    const categoryTree = buildTree();

    res.status(200).json({
      success: true,

      message: "Category tree fetched successfully",

      data: categoryTree,
    });
  } catch (error) {
    next(error);
  }
};
