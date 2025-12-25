import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    sku: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true, maxlength: 200 },
    price: { type: Number, required: true, min: 0 },
    inStock: { type: Number, default: 0, min: 0 },
    description: { type: String, default: "", maxlength: 2000 },
  },
  { timestamps: true }
);

export default mongoose.model("Product", ProductSchema);