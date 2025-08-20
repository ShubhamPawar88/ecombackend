const jwt = require("jsonwebtoken");
const authModel = require("../models/authModel");

const requireSignin = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "Authorization header missing"
      });
    }

    // Handle both "Bearer <token>" and plain token
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Token not provided"
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        success: false,
        message: "JWT_SECRET not configured in environment"
      });
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decode;
    console.log("Decoded token:", decode);
    next();
  } catch (error) {
    console.log(error);
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
      error: error.message
    });
  }
};

const isAdmin = async (req, res, next) => {
  try {
    const user = await authModel.findById(req.user.id);

    if (!user || user.role !== 1) {
      return res.status(401).json({
        success: false,
        message: "Not an authorized admin"
      });
    }
    next();
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

module.exports = { requireSignin, isAdmin };
