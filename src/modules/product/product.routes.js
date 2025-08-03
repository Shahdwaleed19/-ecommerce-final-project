import express, { json } from 'express'
import {     getAllProducts,addProduct,   updateProduct,deleteProduct } from './product.controller.js'
import { verifyToken } from '../../utilities/middleware/verfiyToken.js'
import { isAdmin } from '../../utilities/middleware/isAdmin.js';
import { asyncHandler } from '../../utilities/middleware/errorHandler.js';

export const productsRoutes = express.Router()


productsRoutes.get('/product', verifyToken, getAllProducts )

productsRoutes.post('/product',  express.json(),verifyToken, isAdmin, addProduct);
productsRoutes.patch('/product/:id',  express.json(),verifyToken, isAdmin, updateProduct);
productsRoutes.delete('/product/:id', verifyToken, isAdmin, deleteProduct);

