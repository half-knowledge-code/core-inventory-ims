const Product = require("../models/product");
const Move = require("../models/move");

// GET all products
exports.getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

// CREATE product
exports.createProduct = async (req, res) => {
  const product = new Product(req.body);
  const savedProduct = await product.save();
  res.json(savedProduct);
};

// UPDATE product
exports.updateProduct = async (req, res) => {
  const updated = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
};

// DELETE product
exports.deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
};

exports.getLowStockProducts = async (req, res) => {
  try {
    const products = await Product.find({ quantity: { $lt: 5 } });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// STOCK IN (increase quantity)
exports.stockIn = async (req,res)=>{

const product = await Product.findById(req.params.id);

product.quantity += req.body.quantity;

await product.save();

await Move.create({
productName: product.name,
type: "Stock In",
quantity: req.body.quantity
});

res.json(product);

};
// STOCK OUT (decrease quantity)
exports.stockOut = async (req,res)=>{

const product = await Product.findById(req.params.id);

product.quantity -= req.body.quantity;

await product.save();

await Move.create({
productName: product.name,
type: "Stock Out",
quantity: req.body.quantity
});

res.json(product);

};