import express from "express"
import { registerUser, loginUser } from "../controllers/auth.controllers.js"
import authMiddleware from "../middleware/auth.middleware.js";

const userRouter = express.Router();

userRouter.post("/register",registerUser)
userRouter.post("/login", loginUser)

userRouter.get("/me", authMiddleware, (req, res) => {
    res.json({
      success: true,
      user: req.user,
    });
})

export  default userRouter