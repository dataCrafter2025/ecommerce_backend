const express = require("express");
const cartModel = require("../models/cartModel");
const router = express.Router();

const {
  addToCartController,
  getCartController,
  removeFromCartController,
} = require("../controllers/cartController");

const { requireSignIn } = require("../middleware/authMiddleware");

// protected routes
router.post("/add", requireSignIn, addToCartController);
router.get("/get", requireSignIn, getCartController);
router.post("/remove", requireSignIn, removeFromCartController);
router.delete("/clear", requireSignIn, async (req, res) => {
  await cartModel.deleteMany({ user: req.user.id });
  res.send({ message: "Cart Cleared ✅" });
});

module.exports = router;
