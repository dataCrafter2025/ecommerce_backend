const express = require("express");
const router = express.Router();

const { isAdmin } = require("../middleware/adminMiddleware");

const {
  placeOrderController,
  getOrdersController,
} = require("../controllers/orderController");

const { requireSignIn } = require("../middleware/authMiddleware");

// place order
router.post("/place-order", requireSignIn, placeOrderController);

// get orders
router.get("/my-orders", requireSignIn, getOrdersController);

// ADMIN
router.get("/all-orders", requireSignIn, isAdmin, getAllOrdersController);
router.post(
  "/update-status",
  requireSignIn,
  isAdmin,
  updateOrderStatusController,
);

module.exports = router;
