const Brand = require("../models/product/Brand");
const slugify = require("slugify");
const path = require("path");
const fs = require("fs").promises;

exports.createBrand = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    const logo = req.file ? `/uploads/brands/${req.file.filename}` : "";

    const slug = slugify(name, {
      lower: true,
      strict: true,
    });

    const brandExists = await Brand.findOne({
      $or: [{ name }, { slug }],
    });

    if (brandExists) {
      const error = new Error("Brand already exists");
      error.statusCode = 409;
      throw error;
    }

    const brand = await Brand.create({
      name,
      slug,
      logo,
      description,
    });

    res.status(201).json({
      success: true,
      message: "Brand created successfully",
      data: brand,
    });
  } catch (error) {
    next(error);
  }
};
exports.getBrands = async (req, res, next) => {
  try {
    const brands = await Brand.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Brands fetched successfully",
      data: brands,
    });
  } catch (error) {
    next(error);
  }
};
exports.getBrand = async (req, res, next) => {
  try {
    const { id } = req.params;

    const brand = await Brand.findById(id);

    if (!brand) {
      const error = new Error("Brand not found");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      message: "Brand fetched successfully",
      data: brand,
    });
  } catch (error) {
    next(error);
  }
};
exports.updateBrand = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    const brand = await Brand.findById(id);

    if (!brand) {
      const error = new Error("Brand not found");
      error.statusCode = 404;
      throw error;
    }

    let slug = brand.slug;

    if (name && name !== brand.name) {
      slug = slugify(name, {
        lower: true,
        strict: true,
      });

      const brandExists = await Brand.findOne({
        $or: [{ name }, { slug }],
        _id: { $ne: id },
      });

      if (brandExists) {
        const error = new Error("Brand already exists");
        error.statusCode = 409;
        throw error;
      }
    }

    let logo = brand.logo;

    if (req.file) {
      if (brand.logo) {
        const filePath = path.join(
          process.cwd(),
          brand.logo.replace(/^\//, ""),
        );

        try {
          await fs.unlink(filePath);
        } catch (error) {
          if (error.code !== "ENOENT") {
            throw error;
          }
        }
      }

      logo = `/uploads/brands/${req.file.filename}`;
    }

    const updatedBrand = await Brand.findByIdAndUpdate(
      id,
      {
        name: name ?? brand.name,
        slug,
        logo,
        description: description ?? brand.description,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    res.status(200).json({
      success: true,
      message: "Brand updated successfully",
      data: updatedBrand,
    });
  } catch (error) {
    next(error);
  }
};
exports.updateBrandStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    const brand = await Brand.findById(id);

    if (!brand) {
      const error = new Error("Brand not found");
      error.statusCode = 404;
      throw error;
    }

    brand.isActive = isActive;

    await brand.save();

    res.status(200).json({
      success: true,
      message: "Brand status updated successfully",
      data: {
        id: brand._id,
        isActive: brand.isActive,
      },
    });
  } catch (error) {
    next(error);
  }
};
exports.deleteBrand = async (req, res, next) => {
  try {
    const { id } = req.params;

    const brand = await Brand.findById(id);

    if (!brand) {
      const error = new Error("Brand not found");
      error.statusCode = 404;
      throw error;
    }

    if (brand.logo) {
      const filePath = path.join(process.cwd(), brand.logo.replace(/^\//, ""));

      try {
        await fs.unlink(filePath);
      } catch (error) {
        if (error.code !== "ENOENT") {
          throw error;
        }
      }
    }

    await Brand.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Brand deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
