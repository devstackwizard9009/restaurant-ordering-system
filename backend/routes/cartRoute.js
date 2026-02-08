/*
 * Module: Restaurant Ordering System
 * Author: devstackwizard9009
 *
 * This module is part of a full-stack restaurant
 * ordering application demonstrating real-world
 * order processing workflows.
 */

import express from "express";
import { addToCart, removeFromCart, getCart } from "../controllers/cartController.js";
import authMiddleware from "../middleware/auth.js";

const cartRouter = express.Router();

cartRouter.post("/add",  authMiddleware, addToCart);
cartRouter.post("/remove", authMiddleware, removeFromCart);
cartRouter.post("/get", authMiddleware, getCart);

export default cartRouter;