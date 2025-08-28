import express from "express";
import { User } from "../models/User.js";

const router = express.Router();

// ADMIN LOGIN (plain password, no JWT)
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }

    // Ensure user is admin
    if (!user.isAdmin) {
      return res.status(403).json({ success: false, message: "Access denied: Not an admin" });
    }

    // Compare plain text passwords
    if (password !== user.password) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }

    // Success response
    res.json({
      success: true,
      admin: {
        id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
