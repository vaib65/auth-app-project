import jwt from "jsonwebtoken";
import { UserModel } from "../models/User.models.js";

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer")) {
      return res.status(401).json({
        success: false,
        message: "No token provided",
      });
    }

    const token = authHeader.split(" ")[1];

    const token_decode = jwt.verify( token, process.env.JWT_SECRET);

    const user = await UserModel.findById(token_decode.id).select("-password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    console.log(error);
    res
      .status(401)
      .json({ success: false, message: "Not authorized, invalid token" });
  }
};

export default authMiddleware;
