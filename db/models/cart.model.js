import mongoose, { Schema, model } from "mongoose";

const cartSchema = new Schema({
  userId: {
    type: mongoose.Types.ObjectId,
    ref: "User",
    required: true
  },
  products: [
    {
      productId: {
        type: mongoose.Types.ObjectId,
        ref: "Product",
        required: true
      },
      quantity: {
        type: Number,
        default: 1
      }
    }
  ]
}, {
  timestamps: true,
  versionKey: false
});

export const cartModel = model("Cart", cartSchema);
