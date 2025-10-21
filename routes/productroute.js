import express from "express";

import { createProduct, deleteProduct, getProduct, updateProduct } from "../Backend/controllers/productController.js";

const router = express.Router();

// this is used to get all products  ===== console is helpful for debugging
router.get("/", getProduct);

// filling the required field
router.post("/", createProduct);

// updating product
router.put("/:id", updateProduct);

// deleting the products from the router
router.delete("/:id", deleteProduct);

export default router;