import { model, Schema } from "mongoose"

const userSchema = new Schema({
    username: String,
    age:Number,
    password: String,
    email:String,
    role:{
        type:String,
        enum: ['admin','user'],
        default:"user"
    },

    isConfirmed:{
        type: Boolean,
        default: false
    }
 
},{
    timestamps:true, //createdAt, updatedAt
    versionKey:false // delete --v
})


export const userModel = model("User", userSchema)
export const adminModel = model("Admin", userSchema)