const cartModel = require("../models/cartModel");

const addToCartController = async (req, res) => {
  try {
    const { productId } = req.body;
    if (!req.user) {
      return res.status(401).send({
        success: false,
        message: "Unauthorized",
      });
    }
    const existing = await cartModel.findOne({
      user: req.user.id,
      product: productId,
    });

    if (existing) {
      existing.quantity += 1;
      await existing.save();
    } else {
      const cart = new cartModel({
        user: req.user.id,
        product: productId,
      });

      await cart.save();
    }

    res.send({
      success: true,
      message: "Added to Cart ",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in add to cart",
    });
  }
};

const getCartController = async (req, res) => {
  try {
    const cart = await cartModel
      .find({ user: req.user.id })
      .populate("product");

    res.send({
      success: true,
      cart,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in get cart",
    });
  }
};

// REMOVE FROM CART
const removeFromCartController = async (req, res) => {
  try {
    const { productId } = req.body;

    await cartModel.findOneAndDelete({
      user: req.user.id,
      product: productId,
    });

    res.send({
      success: true,
      message: "Removed from cart",
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in remove cart",
    });
  }
};

module.exports = {
  addToCartController,
  getCartController,
  removeFromCartController,
};
