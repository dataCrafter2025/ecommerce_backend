const productModel = require("../models/productModel");

const createProductController = async (req, res) => {
  try {
    const { name, description, price, category, quantity } = req.body;

    const product = new productModel({
      name,
      description,
      price,
      category,
      quantity,
      createdBy: req.user.id,
    });

    await product.save();

    res.send({
      success: true,
      message: "proudct created Successfully ",
      product,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in create product",
    });
  }
};

const getProductsController = async (req, res) => {
  try {
    const products = await productModel.find().populate("createdBy", "name");

    res.send({
      success: true,
      products,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in get product ",
    });
  }
};

module.exports = { createProductController, getProductsController };
