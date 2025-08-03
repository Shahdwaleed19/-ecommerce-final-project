import express from 'express'
import { dbConnection } from './db/dbConnection.js'
import { userRoutes } from './src/modules/user/user.routes.js'
import { productsRoutes } from './src/modules/product/product.routes.js'
import { cartRoutes } from "./src/modules/cart/cart.routes.js";
import { globalErrorHandler } from './src/utilities/middleware/errorHandler.js';


import cors from 'cors'
import dotenv from 'dotenv'
const app = express()
dotenv.config()


dbConnection
app.use(express.json()); // ✅ لازم يكون فوق userRoutes

// ✅ 1. Middlewares لازم تكون فوق
app.use(cors())            // حل مشكلة CORS أولاً
app.use(express.json())    // علشان يستقبل JSON

// ✅ 2. ثم الراوترات
app.use(userRoutes)
app.use(productsRoutes)
app.use(cartRoutes);
app.use(globalErrorHandler);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    message: err.message || "Internal Server Error"
  });
});

// ✅ 3. Route تجريبي
let x = true
const isAuth = (req, res, next) => {
   if (x) {
      req.user = "Shahd"
      next()
   } else {
      res.json({ message: "there is conflict" })
   }
}

app.get('/', isAuth, (req, res) => {
   res.json({ message: "Done" })
})

// ✅ 4. Server Listener
app.listen(3000, () => {
   console.log("server running");
})
