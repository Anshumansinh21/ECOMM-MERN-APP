import express from "express";
import { Order } from "../models/Order.js";

const router = express.Router();

// Place new order
router.post("/", async (req, res) => {
  try {
    const { user, items, totalPrice, shippingAddress } = req.body;

    const order = new Order({
      user,
      items,
      totalPrice,
      shippingAddress,
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all orders (admin / testing)
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().populate("items.product");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single order
router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("items.product");
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get user's order history
router.get("/user/:userId", async (req, res) => {
  try {
    const orders = await Order.find({ user: req.params.userId })
      .populate("items.product")
      .sort({ createdAt: -1 });
    
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update order status - FIXED VERSION
router.patch("/:id", async (req, res) => {
  try {
    const { status } = req.body;
    
    // Validate the status before updating
    const validStatuses = ["pending", "paid", "shipped", "delivered"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ 
        message: "Invalid status. Must be one of: pending, paid, shipped, delivered" 
      });
    }
    
    // Use findByIdAndUpdate with runValidators to trigger schema validation
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    
    res.json(order);
  } catch (err) {
    console.error("Error updating order status:", err);
    
    // Handle validation errors specifically
    if (err.name === 'ValidationError') {
      return res.status(400).json({ 
        message: "Validation error: " + err.message 
      });
    }
    
    res.status(500).json({ 
      message: err.message || "Internal server error" 
    });
  }
});

export default router;