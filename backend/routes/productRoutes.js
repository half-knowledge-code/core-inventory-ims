const express = require("express");
const router = express.Router();
const productController = require("../controller/productController");

router.get("/products", productController.getProducts);
router.post("/products", productController.createProduct);
router.put("/products/:id", productController.updateProduct);
router.delete("/products/:id", productController.deleteProduct);
router.get("/products/low-stock", productController.getLowStockProducts);
router.put("/products/:id/stockin", productController.stockIn);
router.put("/products/:id/stockout", productController.stockOut);

module.exports = router;