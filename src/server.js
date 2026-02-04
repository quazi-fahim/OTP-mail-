require('dotenv').config()

const express=require("express")
const connectDb = require('./config/db')
const app=express()
const router=require('../src/routes/auth.route')

app.use(express.json())



app.get("/",(req,res)=>{
    console.log("health-check")
})
app.use('/api',router)

app.listen(process.env.PORT,async()=>{
    
    await connectDb()
    console.log(`server is running on PORT ${process.env.PORT}`)
})