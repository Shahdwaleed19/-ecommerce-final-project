// src/modules/cart/cart.controller.js
import { cartModel } from "../../../db/models/cart.model.js";
import { productModel } from "../../../db/models/product.model.js";
import { asyncHandler } from "../../utilities/middleware/errorHandler.js";

export const getMyCart = asyncHandler(async (req, res) => {
  const cart = await cartModel.findOne({ userId: req.decoded._id }).populate("products.productId");
  if (!cart) return res.json({ message: "Your cart is empty", cart: { products: [] } });
  res.json({ message: "Your Cart", cart });
});

export const addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;

  if (!productId || !Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({ message: "Invalid productId or quantity" });
  }

  const product = await productModel.findById(productId);
  if (!product) return res.status(404).json({ message: "Product not found" });

  let cart = await cartModel.findOne({ userId: req.decoded._id });

  if (!cart) {
    cart = await cartModel.create({
      userId: req.decoded._id,
      products: [{ productId, quantity }]
    });
  } else {
    const existingProduct = cart.products.find(p => p.productId.toString() === productId);
    if (existingProduct) {
      existingProduct.quantity += quantity;
    } else {
      cart.products.push({ productId, quantity });
    }
    await cart.save();
  }

  res.json({ message: "Added to cart", cart });
});

export const removeFromCart = asyncHandler(async (req, res) => {
  const { productId } = req.body;
  const cart = await cartModel.findOne({ userId: req.decoded._id });

  if (!cart) return res.status(404).json({ message: "Cart not found" });

  cart.products = cart.products.filter(p => p.productId.toString() !== productId);
  await cart.save();

  res.json({ message: "Removed from cart", cart });
});

export const clearCart = asyncHandler(async (req, res) => {
  await cartModel.findOneAndDelete({ userId: req.decoded._id });
  res.json({ message: "Cart cleared" });
});

