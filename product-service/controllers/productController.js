import products from "../models/productModel.js";

// Get all products
export const getProducts = (req, res) => {
  res.json(products);
};

// Add a new product
export const addProduct = (req, res) => {
  const { name, price, rate } = req.body;

  if (!name || !price || !rate) {
    return res.status(400).json({ message: "name, price and rate are required" });
  }

  const newProduct = { name, price, rate };
  products.push(newProduct);

  res.json({ message: "Product added", product: newProduct });
};
