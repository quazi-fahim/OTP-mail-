const client=require("../config/redis")


const window_Time=15*60;
const Attempts=5;

exports.rateLimiter=async(req,res,next)=>{
   try{
     
    const key=`login_attempts:${req.ip}`

    const attempts=await client.incr(key)
    if(attempts===1){
        await client.expire(key,window_Time);
    }
    if(attempts>Attempts){
        res.status(429).json({
            message:"too many login attempts.try after 15 min"
        })
    }
    next();




   }
   catch(err){
    res.status(500).json({msg:err.msg})
   }
}


