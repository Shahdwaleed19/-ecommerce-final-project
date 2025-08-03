import { userModel } from "../../../db/models/user.model.js"
import { adminModel } from '../../../db/models/user.model.js';

import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv';
dotenv.config();

import { sendMail } from "../../utilities/email/sendMail.js"
import { asyncHandler } from "../../utilities/middleware/errorHandler.js";

let getAllUsers = asyncHandler(async (req,res)=>{
   const users = await userModel.find()
    res.json({message:"all users", users})
}
)



let signup = asyncHandler(async(req, res)=>{

        
        const hashed = bcrypt.hashSync(req.body.password, 8 )
        
        req.body.password = hashed

        const addedUser =  await userModel.insertMany(req.body)

        addedUser[0].password= undefined

        sendMail(req.body.email)

    res.status(201).json({message:"Registered successfully, please confirm your mail", addedUser})
    
}
)

let login = asyncHandler(async(req, res)=>{
    
    const foundedUser = await userModel.findOne({email:req.body.email})

if (!foundedUser.isConfirmed) {
  return res.status(401).json({ message: "Please confirm your email first." });
}

    if(!foundedUser) return res.json({message:"email or password not correct"})

    const match = bcrypt.compareSync(req.body.password, foundedUser.password)

    if(!match) return res.status(409).json({message:"email or password not correct "}) 
        
let token = jwt.sign(
  { _id: foundedUser._id, role: foundedUser.role },
  process.env.JWT_SECRET
);
       
    res.status(200).json({message:`welcome ${foundedUser.username}`, token})


    })

// let updateUser =asyncHandler( async(req,res)=>{
//     // const exist = await userModel.findOne({email:req.body.email})
//      const exist = await userModel.findOne({_id:req.params.id})
    
    
//     if(!exist) 
//         return res.json({message:" user with this email doesn't exist"})

//         const updatedUser =await userModel.findByIdAndUpdate( req.params.id , {...req.body},{returnDocument:"after"})
//         res.json({message:"updated successfully", updatedUser})
// }
// )
let updateUser = asyncHandler(async(req,res)=>{
    //  Check if user is authorized
    if (req.decoded._id !== req.params.id && req.decoded.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    const exist = await userModel.findOne({_id:req.params.id})
    
    if(!exist) 
        return res.json({message:"User doesn't exist"})

    const updatedUser = await userModel.findByIdAndUpdate(req.params.id, {...req.body}, { new: true })
    res.json({message:"Updated successfully", updatedUser})
})


let deleteUser = asyncHandler(async(req,res)=>{
//     if(role=="user"){
//        const deletedUser = await userModel.findOneAndDelete({_id:req.params.id,createdBy:req.decoded._id})
//     res.json({message:"user deleted successfully",deletedUser}) 
//     }else{
//   const deletedUser = await userModel.findByIdAndDelete(req.params.id)
//     res.json({message:"user deleted successfully",deletedUser})
//     }
  

    const deletedUser = await userModel.findByIdAndDelete(req.params.id)
    res.json({message:"user deleted successfully",deletedUser})
}
)

const verifyAccount = (req, res) => {
  const token = req.params.email; // misnamed, but ok

  jwt.verify(token, process.env.EMAIL_SECRET, async (err, decoded) => {
    if (err) return res.status(403).json({ message: "Invalid email" });

    const user = await userModel.findOneAndUpdate(
      { email: decoded.email },
      { isConfirmed: true },
      { new: true }
    );

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ message: "Email confirmed successfully", user });
  });
};



export {
    getAllUsers,
    signup,
    updateUser,
    deleteUser,
    login,
    verifyAccount
}