const nodemailer=require('nodemailer')


const transporter=nodemailer.createTransport({
   service:"gmail",
   auth:{
    user:process.env.Mail_User,
    pass:process.env.Mail_Pass
   }


})


transporter.verify((err, success) => {
  if (err) {
    console.error("❌ SMTP Error:", err);
  } else {
    console.log("✅ SMTP Ready");
  }
});



exports. SendOtpMail=async(email ,otp)=>{
    try{
const info=await transporter.sendMail({
        from:`"OTP AUTH"<${process.env.Mail_User}>`,
        to:email,
        subject:"OTP verification",
        html:`<h2>your otp:${otp}</h2>
        <p>valid for 5 minutes</p>`
    })
console.log("✅ Mail accepted:", info.accepted);
    console.log("❌ Mail rejected:", info.rejected);
    console.log("📩 Response:", info.response);

    }catch(err){
          console.error("❌ Mail send failed:", err.message);
        res.status(500).json({msg:err.msg})
    }
}

exports.generateOtp=()=>{
return Math.floor(10000+Math.random()*900000).toString();
}