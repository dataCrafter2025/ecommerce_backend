const userModel = require("../models/userModel");

const isAdmin = async (req, res, next) => {
  try {
    const user = await userModel.findById(req.user.id);

    if (user.role !== "admin") {
      return res.send({
        success: false,
        message: "Admin access required",
      });
    }

    next();
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in admin middleware",
    });
  }
};

module.exports = { isAdmin };
