const jwt = require("jsonwebtoken");
const User = require("../models/authModel");

const protect = async (req, res, next) => {
  try {
    const token = req.cookies.token; // ✅ Correct cookie name


    if (!token) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = await User.findById(decoded.userId).select("-password"); // ✅ use decoded.userId as per your login payload

    if (!req.user) {
      return res.status(401).json({ message: "User not found" });
    }

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = protect;
