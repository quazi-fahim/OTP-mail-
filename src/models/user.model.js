const mongoose=require("mongoose")
const UserSchema=new mongoose.Schema({


    email:{
        type:String
        ,required:true,
        unique:true,
        trim:true,
    },
    password:{
        type:String,
        required:true,
        min:4,
    },
    isVerified:{
 type:Boolean,
 default:false,
    }

},{timestamps:true})

module.exports=mongoose.model("User",UserSchema)