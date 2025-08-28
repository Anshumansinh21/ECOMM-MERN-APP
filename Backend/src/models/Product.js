import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: 0,
    },
    category: {
      type: String,
      default: "general",
    },
    stock: {
      type: Number,
      default: 0,
    },
    image: {
      type: String,
      default: "", // you can store an image URL
    },
  },
  { timestamps: true }
);

export const Product = mongoose.model("Product", productSchema);
