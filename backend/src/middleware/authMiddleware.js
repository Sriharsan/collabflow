import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  // 🔹 Extract token from "Authorization: Bearer <token>"
  const token = req.headers["authorization"]?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ msg: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, "secret"); // Use your JWT secret
    req.user = decoded; // Attach user data to request
    next(); // Continue to next middleware/controller
  } catch (err) {
    return res.status(403).json({ msg: "Invalid token" });
  }
};