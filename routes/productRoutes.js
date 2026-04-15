const express = require("express");
const { requireSignIn } = require("../middleware/authMiddleware");
const {
  createProductController,
  getProductsController,
} = require("../controllers/productController");

const router = express.Router();

router.post("/create-product", requireSignIn, createProductController);

router.get("/get-products", getProductsController);

module.exports = router;
