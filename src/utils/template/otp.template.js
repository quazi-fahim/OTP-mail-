const baseTemplate = ({ title, name, otp, message }) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f4f6f8;
      padding: 20px;
    }
    .container {
      max-width: 500px;
      margin: auto;
      background: #ffffff;
      padding: 25px;
      border-radius: 8px;
    }
    .otp {
      font-size: 28px;
      font-weight: bold;
      letter-spacing: 4px;
      color: #2563eb;
      text-align: center;
      margin: 20px 0;
    }
  </style>
</head>
<body>
  <div class="container">
    <h2>${title}</h2>
    <p>Hello <strong>${name || "User"}</strong>,</p>
    <p>${message}</p>

    <div class="otp">${otp}</div>

    <p>This OTP is valid for <b>5 minutes</b>.</p>
    <p>If you did not request this, please ignore.</p>

    <p>Thanks,<br/>OTP Auth Team</p>
  </div>
</body>
</html>
`;

module.exports = {
  sendOtpTemplate: ({ name, otp }) =>
    baseTemplate({
      title: "OTP Verification",
      name,
      otp,
      message: "Use the OTP below to verify your account."
    }),

  resendOtpTemplate: ({ name, otp }) =>
    baseTemplate({
      title: "Resend OTP",
      name,
      otp,
      message: "Here is your new OTP as requested."
    }),

  forgotOtpTemplate: ({ name, otp }) =>
    baseTemplate({
      title: "Password Reset OTP",
      name,
      otp,
      message: "Use this OTP to reset your password."
    }),
};
