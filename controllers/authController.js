const userModel = require("../models/userModel");
const jwt = require("jsonwebtoken");

const bcrypt = require("bcrypt");

const registerController = async (req, res) => {
  try {
    const { email, name, password } = req.body;

    const existing = await userModel.findOne({ email });

    if (existing) {
      return res.send({
        success: false,
        message: "User already Exists ",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new userModel({
      name,
      email,
      password: hashedPassword,
    });

    await user.save();

    res.send({
      success: true,
      message: "User register successfully ",
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in Registor API ",
    });
  }
};

const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.send({
        success: false,
        message: "User not found ",
      });
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.send({
        success: false,
        message: "Invalid password ",
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.send({
      success: true,
      message: "Login Successfull",
      token,
      user,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in login ",
    });
  }
};

module.exports = { registerController, loginController };
