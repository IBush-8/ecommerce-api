const jwt = require("jsonwebtoken");
const User = require("../models/user/User");
const { JWT_SECRET } = require("../config/env");

exports.authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      const error = new Error("Authentication required");

      error.statusCode = 401;
      throw error;
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, JWT_SECRET);

    const user = await User.findById(decoded.userId);

    if (!user) {
      const error = new Error("User not found");

      error.statusCode = 404;
      throw error;
    }

    if (!user.isActive) {
      const error = new Error("User account is inactive");

      error.statusCode = 403;
      throw error;
    }

    req.user = user;

    next();
  } catch (error) {
    next(error);
  }
};
