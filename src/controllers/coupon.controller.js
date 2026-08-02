const Coupon = require("../models/product/Coupon");

exports.createCoupon = async (req, res, next) => {
  try {
    const {
      code,
      type,
      value,
      minPurchaseAmount,
      maxDiscountAmount,
      usageLimit,
      startDate,
      endDate,
      products,
      categories,
      brands,
    } = req.body;

    const couponExists = await Coupon.findOne({
      code: code.toUpperCase(),
    });

    if (couponExists) {
      const error = new Error("Coupon already exists");
      error.statusCode = 409;
      throw error;
    }

    const coupon = await Coupon.create({
      code,
      type,
      value,
      minPurchaseAmount,
      maxDiscountAmount,
      usageLimit,
      startDate,
      endDate,
      products,
      categories,
      brands,
    });

    res.status(201).json({
      success: true,
      message: "Coupon created successfully",
      data: coupon,
    });
  } catch (error) {
    next(error);
  }
};
exports.getCoupons = async (req, res, next) => {
  try {
    const coupons = await Coupon.find()
      .populate("products", "name")
      .populate("categories", "name")
      .populate("brands", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Coupons fetched successfully",
      data: coupons,
    });
  } catch (error) {
    next(error);
  }
};
exports.getCoupon = async (req, res, next) => {
  try {
    const { id } = req.params;

    const coupon = await Coupon.findById(id)
      .populate("products", "name")
      .populate("categories", "name")
      .populate("brands", "name");

    if (!coupon) {
      const error = new Error("Coupon not found");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      message: "Coupon fetched successfully",
      data: coupon,
    });
  } catch (error) {
    next(error);
  }
};
exports.updateCoupon = async (req, res, next) => {
  try {
    const { id } = req.params;

    const coupon = await Coupon.findById(id);

    if (!coupon) {
      const error = new Error("Coupon not found");
      error.statusCode = 404;
      throw error;
    }


    const updatedCoupon = await Coupon.findByIdAndUpdate(
      id,
      {
        ...req.body,
        code: req.body.code
          ? req.body.code.toUpperCase()
          : coupon.code,
      },
      {
        new: true,
        runValidators: true,
      }
    );


    res.status(200).json({
      success: true,
      message: "Coupon updated successfully",
      data: updatedCoupon,
    });


  } catch (error) {
    next(error);
  }
};
exports.updateCouponStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;


    const coupon = await Coupon.findById(id);


    if (!coupon) {
      const error = new Error("Coupon not found");
      error.statusCode = 404;
      throw error;
    }


    coupon.status = status;

    await coupon.save();


    res.status(200).json({
      success: true,
      message: "Coupon status updated successfully",
      data: {
        id: coupon._id,
        status: coupon.status,
      },
    });


  } catch (error) {
    next(error);
  }
};
exports.deleteCoupon = async (req, res, next) => {
  try {
    const { id } = req.params;


    const coupon = await Coupon.findById(id);


    if (!coupon) {
      const error = new Error("Coupon not found");
      error.statusCode = 404;
      throw error;
    }


    await Coupon.findByIdAndDelete(id);


    res.status(200).json({
      success: true,
      message: "Coupon deleted successfully",
    });


  } catch (error) {
    next(error);
  }
};