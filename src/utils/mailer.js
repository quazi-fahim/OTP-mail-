const nodemailer=require('nodemailer')


const {sendOtpTemplate,forgotOtpTemplate,resendOtpTemplate}=require('../utils/template/otp.template')


const transporter=nodemailer.createTransport({
   service:"gmail",
   auth:{
    user:process.env.Mail_User,
    pass:process.env.Mail_Pass
   },
  

})


transporter.verify((err, success) => {
  if (err) {
    console.error("❌ SMTP Error:", err);
  } else {
    console.log("✅ SMTP Ready");
  }
});



exports. SendOtpMail=async({email,name,otp})=>{
    try{
   
const info=await transporter.sendMail({
        from:`"OTP AUTH"<${process.env.Mail_User}>`,
        to:email,
        subject:"OTP verification",
        html:sendOtpTemplate({name,otp})
    })
console.log("✅ Mail accepted:", info.accepted);
    console.log("❌ Mail rejected:", info.rejected);
    console.log("📩 Response:", info.response);
   

    }catch(err){
          console.error("❌ Mail send failed:", err.message);
        throw new Error(err.message)
    }
}
exports.resendOtpMail=async({email,name,otp})=>{
  try{
    const info=await transporter.sendMail({
      from:`"OTP AUTH"<${process.env.Mail_User}>`,
      to:email,
      subject:"Resend OTP",
      html:resendOtpTemplate({name,otp})
    })
  }catch(err){
          console.error("❌ Mail send failed:", err.message);
        throw new Error(err.message)
    }
}
exports.forgotOtpMail=async({email,name,otp})=>{
  try{
    const info=await transporter.sendMail({
      from:`"OTP AUTH"<${process.env.Mail_User}>`,
      to:email,
      subject:"Password Reset OTP",
      html:forgotOtpTemplate({name,otp})
    })
  }catch(err){
          console.error("❌ Mail send failed:", err.message);
        throw new Error(err.message)       
    }
  }


exports.generateOtp=()=>{
return Math.floor(10000+Math.random()*900000).toString();
}


