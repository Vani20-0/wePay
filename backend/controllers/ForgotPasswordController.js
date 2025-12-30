const bcrypt = require("bcrypt");
const usermodel = require("../models/usermodel");
const otpGenerator = require("otp-generator");
const dotenv = require('dotenv');
dotenv.config({path: "../.env"});
const userProfile = require("../models/userProfile");
const nodemailer = require("nodemailer");
const ForgotPassword = require("../models/ForgotPasswordmodel");

const sendOtp = async (req, res) => {
    try {
        const {email} = req.body;
        console.log(email);
        const cDate = new Date();

        if (!email || !email.trim()) {
          return res.status(400).json({
           success: false,
           msg: "Email is required",
           });
        }

        const profile = await userProfile.findOne({ email });

        if (!profile) {
           return res.status(404).json({
           success: false,
           msg: "No user found with this email",
         });
       }
      
        const otp = otpGenerator.generate(4, {
            upperCaseAlphabets: false,
            lowerCaseAlphabets: false,
            specialChars: false,
        });

        await ForgotPassword.findOneAndUpdate(
            {email: email},
            {
                uid: profile.uid,
                otp,
                otpExpiration: new Date(Date.now() + 5 * 60 * 1000)
            },
            {upsert: true, new: true}
        );

        console.log(otp)

        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
             user: process.env.EMAIL_USER,
             pass: process.env.EMAIL_PASS,
            },
        });

        await transporter.sendMail({
           to: email,
           subject: "Password Reset OTP",
           html: `<p>Your OTP is <b>${otp}</b>. It expires in 5 minutes.</p>`,
        });

        return res.status(200).json({
          success: true,
          msg: "OTP sent to email",
       });

    } catch (err) {
       console.error(err);
       res.status(500).json({ msg: "Server error" });
    }
};


const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    const record = await ForgotPassword.findOne({ email });

    if (!record) {
      return res.status(400).json({ msg: "OTP not requested" });
    }

    if (record.otp !== otp) {
      return res.status(400).json({ msg: "Invalid OTP" });
    }

    if (record.otpExpiration < Date.now()) {
      return res.status(400).json({ msg: "OTP expired" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password in UserProfile
    await userProfile.findOneAndUpdate(
      { uid: record.uid },
      { password: hashedPassword }
    );

    // Cleanup
    await ForgotPassword.deleteOne({ email });

    res.status(200).json({
      success: true,
      msg: "Password updated successfully",
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

module.exports = { sendOtp, resetPassword};
