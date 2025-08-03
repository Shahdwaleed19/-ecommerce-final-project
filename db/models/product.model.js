import mongoose, { model, Schema } from "mongoose"


const productSchema = new Schema({
    title:String,
    description: String,
    price:Number,
    categotry:String,
    images:[String],
    stock:Number,
    createdBy:{
        type: mongoose.Types.ObjectId,
        ref:"Admin"
    }, 

},{
    timestamps:true, //createdAt, updatedAt
    versionKey:false // delete --v
})

export const productModel = model("Product", productSchema)