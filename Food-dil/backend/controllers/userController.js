import userModel from "../models/userModel.js";
import JWT from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";

const createToken = (id) => {
  return JWT.sign({ id }, process.env.JWT_SECRET);
};

const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User doesn't exists" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({ success: false, message: "invalid credentials" });
    }

    const token = createToken(user._id);
    res.json({ success: true, token });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "error" });
  }
};

const register = async (req, res) => {
  const { email, name, password } = req.body;
  try {
    const exists = await userModel.findOne({ email });
    if (exists) {
      return res.json({ success: false, message: "User already exists" });
    }
    if (!validator.isEmail(email)) {
      return res.json({
        success: false,
        message: "please enter correct email",
      });
    }
    if (password.length < 8) {
      return res.json({
        success: false,
        message: "password can be atleast 8 characters",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new userModel({
      name: name,
      email: email,
      password: hashedPassword,
    });

    const user = await newUser.save();
    const token = createToken(user._id);
    return res.json({ success: true, token, message: "your are registered" });
  } catch (error) {
    console.log("ERROR");
    return res.json({ success: false, message: "there is an error" });
  }
};

const get_user_Name = async (req, res) => {
  try {
    const user = await userModel.findById(req.body.userId).select("name");
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    return res.json({ success: true, name: user.name });
  } catch (error) {
    console.error("Failed to get user name:", error);
    return res
      .status(500)
      .json({ success: false, message: "Could not get user name" });
  }
};
export { login, register, get_user_Name };
