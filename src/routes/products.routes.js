import { Router } from "express";
import { getAllProducts, createProduct } from "../controllers/ProductsController.js";

const router = Router();

router.get("/", getAllProducts);
router.post("/", createProduct);

export default router;