const mongoose=require("mongoose")

const connectDb=async()=>{
    try{
      await  mongoose.connect(process.env.MONGO_DB_URI)
      console.log("connected to database")
    }
    catch(err){
  console.log("not connected to database")
    }
}

module.exports=connectDb