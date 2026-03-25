const nodemailer = require("nodemailer");

const sendMail = async (email, content, subject = "Email Verification OTP") => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.user,
      pass: process.env.pass,
    },
  });

  await transporter.sendMail({
    from: process.env.user,
    to: email,
    subject: subject,
    text: subject === "Email Verification OTP" ? `Your OTP is ${content}` : content,
  });
};

module.exports = sendMail;
