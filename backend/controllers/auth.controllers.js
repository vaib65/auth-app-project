import { UserModel } from "../models/User.models.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import validator from "validator";

const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const existedUser = await UserModel.findOne({
      $or: [{ name }, { email }],
    });

    if (existedUser) {
      return res.json({ success: false, message: "User already exist" });
    }

    //email validation
    if (!validator.isEmail(email)) {
      return res.json({
        success: false,
        message: "Email not valid,Please enter valid email",
      });
    }

    //password validation
    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Please enter strong Password",
      });
    }

    //hashing password

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await UserModel.create({
      name,
      email,
      password: hashedPassword,
    });

    const createdUser = await UserModel.findById(newUser._id).select(
      "-password"
    );

    if (!createdUser) {
      return res.json({
        success: false,
        message: "Something went wrong while registering user",
      });
    }

    res.json({
      success: true,
      createdUser,
      message: "User registered successfully",
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error registering user" });
  }
};

const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET);
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await UserModel.findOne({
      email,
    });
    if (!user) {
      return res.json({ success: false, message: "User does not exist" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    const token = createToken(user._id);
    
    return res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      message: "User logged in successfully",
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error while login user" });
  }
};

export { registerUser, loginUser };
