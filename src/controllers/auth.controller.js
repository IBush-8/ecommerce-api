const User = require("../models/user/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const {JWT_SECRET} = require("../config/env")

exports.register = async (req, res, next) => {
  try {
    const { username, phone, email, password } = req.body;

    if (!username || !phone || !password) {
      const error = new Error("Username, phone and password are required");

      error.statusCode = 400;
      throw error;
    }

    const existingUser = await User.findOne({
      $or: [{ username }, { phone }, { email }],
    });

    if (existingUser) {
      const error = new Error("User already exists");

      error.statusCode = 409;
      throw error;
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      username,

      phone,

      email,

      password: hashedPassword,
    });

    res.status(201).json({
      success: true,

      message: "User registered successfully",

      data: {
        id: user._id,
        username: user.username,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, phone, password } = req.body;

    if (!password || (!email && !phone)) {
      const error = new Error("Credentials are required");

      error.statusCode = 400;
      throw error;
    }

    const user = await User.findOne({
      $or: [{ email }, { phone }],
    });

    if (!user) {
      const error = new Error("Invalid credentials");

      error.statusCode = 401;
      throw error;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      const error = new Error("Invalid credentials");

      error.statusCode = 401;
      throw error;
    }

    const token = jwt.sign(
      {
        userId: user._id,
        role: user.role,
      },

      JWT_SECRET,

      {
        expiresIn: "7d",
      },
    );

    res.status(200).json({
      success: true,

      message: "Login successful",

      data: {
        token,
        user: {
          id: user._id,
          username: user.username,
          role: user.role,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};
