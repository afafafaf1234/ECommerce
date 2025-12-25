import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import mongoose from "mongoose";
import methodOverride from "method-override";
import morgan from "morgan";

import userRoutes from "./routes/users.routes.js";
import productRoutes from "./routes/products.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/mvc_shop";

// __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middlewares
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method")); // for HTML forms: ?_method=PUT/DELETE

// Views (EJS render for .html)
app.set("views", path.join(__dirname, "views"));
app.engine("html", (await import("ejs")).renderFile);
app.set("view engine", "html");

app.use("/static", express.static(path.join(__dirname, "public")));

// Routes
app.get("/", (req, res) => res.render("index.html"));
app.use("/users", userRoutes);
app.use("/products", productRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
});

// DB + start
(async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected:", MONGODB_URI);

    app.listen(PORT, () => {
      console.log(`Server started: http://localhost:${PORT}`);
    });
  } catch (e) {
    console.error("Failed to start app:", e);
    process.exit(1);
  }
})();