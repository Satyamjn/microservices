import orders from "../models/orderModel.js";

// Get all orders
export const getOrders = (req, res) => {
  res.json(orders);
};

// Add a new order
export const addOrder = (req, res) => {
  const { orderName, price, rate } = req.body;

  if (!orderName || !price || !rate) {
    return res.status(400).json({ message: "orderName, price and rate are required" });
  }

  const newOrder = { orderName, price, rate };
  orders.push(newOrder);

  res.json({ message: "Order placed", order: newOrder });
};
