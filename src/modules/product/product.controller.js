import { productModel} from "../../../db/models/product.model.js"
import { asyncHandler } from "../../utilities/middleware/errorHandler.js";



let getAllProducts = asyncHandler(async(req,res)=>{
   const products = await productModel.find().populate("createdBy")
   res.json({message:"all Products", products})
}
)
let addProduct = asyncHandler(async(req,res)=>{


req.body.createdBy = req.decoded._id
 const addedProduct = await productModel.insertMany(req.body)
res.json({message:"added successfully", product:addedProduct})
    
   
}
)

let updateProduct = asyncHandler(async(req,res)=>{

    const updated =await productModel.findByIdAndUpdate(req.params.id, {...req.body},{new:true})
    res.json({message:"updated done", updated})

})

let deleteProduct = asyncHandler(async(req,res)=>{
   const deletedProduct= await productModel.findOneAndDelete({_id:req.params.id,createdBy:req.decoded._id})
    res.json({message:"deleted done",deletedProduct})
})

export{
    getAllProducts,
    addProduct,
    updateProduct,
    deleteProduct
}