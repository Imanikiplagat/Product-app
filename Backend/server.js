import express from 'express';
import dotenv from "dotenv";
import { connectDB } from './config/db.js';
import Product from './models/product.js';
import mongoose from 'mongoose';

import productRoutes from "../routes/productroute.js";

dotenv.config();

const app = express();

app.use(express.json());// allows us to use json data in the req.body ,,middleware

app.use("/api/products", productRoutes);

app.listen(5000, () => {
    connectDB();
    console.log("Server started at http://localhost:5000 ");
});
