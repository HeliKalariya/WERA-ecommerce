import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const adminAuth = async (req, res, next) => {
  try {
    const token = req.headers.token;

    if (!token) {
      return res.status(403).json({ success: false, message: "Not authorized, login again" });
    }

    // Decode the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Ensure it's the admin
    if (decoded.email !== process.env.ADMIN_EMAIL || decoded.role !== "admin") {
      return res.status(403).json({ success: false, message: "Access denied, not an admin" });
    }

    // ✅ Allow access
    next();
  } catch (error) {
    console.error("🔥 Admin Auth Error:", error);
    res.status(403).json({ success: false, message: "Invalid or expired token, login again" });
  }
};

export default adminAuth;
