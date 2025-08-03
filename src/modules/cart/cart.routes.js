// src/modules/cart/cart.routes.js
import express from "express";
import { getMyCart, addToCart, removeFromCart, clearCart } from "./cart.controller.js";
import { verifyToken } from "../../utilities/middleware/verfiyToken.js";

export const cartRoutes = express.Router();

cartRoutes.get("/cart", verifyToken, getMyCart);
cartRoutes.post("/cart", express.json(), verifyToken, addToCart);
cartRoutes.delete("/cart/item", express.json(), verifyToken, removeFromCart);
cartRoutes.delete("/cart", verifyToken, clearCart);
