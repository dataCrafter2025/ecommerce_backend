const orderModel = require("../models/orderModel");
const cartModel = require("../models/cartModel");

const placeOrderController = async (req, res) => {
  try {
    const cartItems = await cartModel
      .find({ user: req.user.id })
      .populate("product");

    if (cartItems.length === 0) {
      return res.send({
        success: false,
        message: "Cart is empty",
      });
    }

    // total amount calculate
    let total = 0;
    const products = cartItems.map((item) => {
      if (!item.product) {
        throw new Error("Product not found (deleted or invalid)");
      }
      total += item.product.price * item.quantity;

      return {
        product: item.product._id,
        quantity: item.quantity,
      };
    });

    // create order
    const order = new orderModel({
      user: req.user.id,
      products,
      totalAmount: total,
    });

    await order.save();

    // clear cart
    await cartModel.deleteMany({ user: req.user.id });

    res.send({
      success: true,
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in placing order",
    });
  }
};

const getOrdersController = async (req, res) => {
  try {
    const orders = await orderModel
      .find({ user: req.user.id })
      .populate("products.product");

    res.send({
      success: true,
      orders,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in get orders",
    });
  }
};

const updateOrderStatusController = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    const order = await orderModel.findByIdAndUpdate(
      orderId,
      { status },
      { new: true },
    );

    res.send({
      success: true,
      message: "Order status updated",
      order,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in updating order",
    });
  }
};

const getAllOrdersController = async (req, res) => {
  try {
    const orders = await orderModel
      .find()
      .populate("user", "name email")
      .populate("products.product");

    res.send({
      success: true,
      orders,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Error in get all orders",
    });
  }
};

module.exports = { placeOrderController, getOrdersController };
