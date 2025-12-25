import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email format"],
    },
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
    role: {
      type: String,
      enum: ["customer", "admin", "manager"],
      default: "customer",
    },
    phone: { type: String, trim: true, maxlength: 30 },
  },
  { timestamps: true }
);

export default mongoose.model("User", UserSchema);