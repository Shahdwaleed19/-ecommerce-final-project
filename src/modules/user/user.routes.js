
import express from 'express'
import { deleteUser, getAllUsers, login, signup, updateUser, verifyAccount } from './user.controller.js'
import { checkEmail } from '../../utilities/middleware/checkEmail.js'
import { verifyToken } from '../../utilities/middleware/verfiyToken.js';
import { asyncHandler } from '../../utilities/middleware/errorHandler.js';
import { adminModel } from '../../../db/models/user.model.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';


export const userRoutes = express.Router()


userRoutes.use(express.json())

userRoutes.get('/user', verifyToken, (req, res, next) => {
  if (req.decoded.role !== "admin") {
    return res.status(403).json({ message: "Only admins can view all users." });
  }
  next();
}, getAllUsers);

userRoutes.get('/user/verify/:email', verifyAccount)

userRoutes.post('/user', checkEmail , signup )

userRoutes.post('/user/login', login)

userRoutes.post('/admin/login', asyncHandler(async (req, res) => {
  const admin = await adminModel.findOne({ email: req.body.email });

  if (!admin || admin.role !== "admin") {
    return res.status(401).json({ message: "Not authorized" });
  }

  const match = bcrypt.compareSync(req.body.password, admin.password);
  if (!match) return res.status(401).json({ message: "Wrong password" });

const token = jwt.sign({ _id: admin._id, role: admin.role }, process.env.JWT_SECRET);
  res.json({ message: "Welcome Admin", token });
}));


userRoutes.put('/user/:id', verifyToken, updateUser);

userRoutes.delete('/user/:id', deleteUser)