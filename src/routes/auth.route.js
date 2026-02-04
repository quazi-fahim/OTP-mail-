const express=require("express");
const { register, verifyOtp, login, resendOtpRoute } = require("../controller/auth.controller");
const router=express.Router();
const {rateLimiter}=require('../midileware/ratelimiter')


router.post("/register",register)
router.post("/verify-otp",verifyOtp)
router.post("/login",rateLimiter,login)
router.post('/resendotp',resendOtpRoute)

module.exports=router