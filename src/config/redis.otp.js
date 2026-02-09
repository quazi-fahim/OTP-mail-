const client=require('../config/redis')

const OTP_EXPIRY=300;
const MAX_RESEND=8;
const COOLDOWN=30;


exports.saveOtp=async(email,otp,resendCount=1)=>{
   if (!client.isOpen) {
    throw new Error("Redis not connected");
  }
  const key=`otp:${email}`
 const value={
    otp:otp.toString(),
    resendCount,
    lastSent:Date.now()
 }
   console.log("👉 SAVING OTP:", key, value);
   await client.setEx(key, OTP_EXPIRY, JSON.stringify(value));

  console.log("👉 VERIFY REDIS:", await client.get(key));


}

exports.getOtp=async(email)=>{
    const key=`otp:${email}`
    const data=await client.get(key)
   return data?JSON.parse(data):null
}
exports.resendOtp = (otpData) => {
  if (!otpData) {
    return { allowed: true };
  }

  const timeDiff = (Date.now() - otpData.lastSent) / 1000;

  if (timeDiff < COOLDOWN) {
    return {
      allowed: false,
      message: `Wait ${Math.ceil(COOLDOWN - timeDiff)} seconds`
    };
  }

  if (otpData.resendCount >= MAX_RESEND) {
    return {
      allowed: false,
      message: "Resend limit reached"
    };
  }

  return { allowed: true };
};

exports.deleteOtp = async (email) => {
  await client.del(`otp:${email}`);
};
