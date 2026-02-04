const User = require("../models/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const client = require("../config/redis");
const {
  getOtp,
  resendOtp,
  saveOtp,
  deleteOtp,
} = require("../config/redis.otp");
const { SendOtpMail, generateOtp } = require("../utils/mailer");
exports.register = async (req, res) => {
  try {
    let { email, password } = req.body;
    console.log("saveOtp is:", saveOtp);

    if (!email || !password) {
      return res.status(400).json({ message: "Email & password required" });
    }

    email = email.trim().toLowerCase();

    let user = await User.findOne({ email });

    if (!user) {
      const hash = await bcrypt.hash(password, 10);
      user = await User.create({
        email,
        password: hash,
        isVerified: false,
      });
    }

    const otp = generateOtp();
    console.log("🔥 BEFORE saveOtp");
    await saveOtp(email, otp, 1);
    console.log("🔥 AFTER saveOtp");
    await SendOtpMail(email, otp);
    console.log("🧪 OTP IMMEDIATE:", await getOtp(email));

    res.status(200).json({
      message: "OTP sent to email",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.verifyOtp = async (req, res) => {
  try {
    let { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ message: "Email & OTP required" });
    }

    email = email.trim().toLowerCase();

    const otpData = await getOtp(email);
    console.log("OTP FROM REDIS:", otpData);

    if (!otpData || !otpData.otp) {
      return res.status(400).json({ message: "OTP expired or not found" });
    }

    if (otpData.otp !== otp.toString()) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.isVerified = true;
    await user.save();

    await deleteOtp(email);

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.SECRET_KEY,
      { expiresIn: "7d" }, 
    );

    res.status(200).json({
      message: "OTP verified successfully",
      token,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ msg: "email & password not found" });

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "invalid credentials" });
    if (!user.isVerified)
      return res.status(403).json({ msg: "email not fond" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(403).json({ msg: "invalid credentials" });

    await client.del(`login_attempts:${req.ip}`);

    const token = jwt.sign(
      { user: user._id, email: user.email },
      process.env.JWT_SECRET,
      { ExpiresIn: "7d" },
    );
    res.json(200).json({
      image: "Login successfully",
      token,
    });
  } catch (err) {
    res.status(500).json({ err: "server error" });
  }
};



exports.resendOtpRoute = async (req, res) => {
  try {
    let { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email required" });
    }

    email = email.trim().toLowerCase();

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.isVerified) {
      return res.status(400).json({ message: "User already verified" });
    }

    const otpData = await getOtp(email);

    const check = resendOtp(otpData);
    if (!check.allowed) {
      return res.status(429).json({ message: check.message });
    }

    const otp = generateOtp();
    const resendCount = otpData ? otpData.resendCount + 1 : 1;

    await saveOtp(email, otp, resendCount);

    l;
    await SendOtpMail(email, otp);

    res.status(200).json({
      message: "OTP resent to email",
      resendCount,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
