import Product from "../models/Product.js";

export async function getAllProducts(req, res, next) {
  try {
    const products = await Product.find().sort({ createdAt: -1 }).lean();
    return res.json(products);
  } catch (e) {
    return next(e);
  }
}

export async function createProduct(req, res, next) {
  try {
    const created = await Product.create({
      sku: req.body.sku,
      title: req.body.title,
      price: req.body.price,
      inStock: req.body.inStock,
      description: req.body.description,
    });
    return res.status(201).json(created);
  } catch (e) {
    if (e?.code === 11000) {
      e.status = 409;
      e.message = "SKU already exists";
    }
    return next(e);
  }
}