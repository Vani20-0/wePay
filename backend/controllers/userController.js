const axios = require("axios");
const usermodel = require("../models/usermodel");
const otpGenerator = require("otp-generator");
const dotenv = require('dotenv');
const {generateToken} = require('../middleware/authorization')
dotenv.config({path: "../.env"});
const userProfile = require("../models/userProfile");

const sendOtp = async (req, res) => {
    try {
        const {phone_number} = req.body;
        console.log(phone_number)
        const cDate = new Date();
        if (!phone_number || !phone_number.trim()) {
          return res.status(400).json({
           success: false,
           msg: "Phone number is required",
           });
        }
        const trimmedPhone = phone_number.trim();
        const otp = otpGenerator.generate(4, {
            upperCaseAlphabets: false,
            lowerCaseAlphabets: false,
            specialChars: false,
        });

        await usermodel.findOneAndUpdate(
            {phone_number:trimmedPhone},
            {otp, otpExpiration: new Date(Date.now() + 5 * 60 * 1000)},
            {upsert: true, new: true, setDefaultsOnInsert: true}
        )
        console.log(otp)
        const response = await axios.get("https://gateway.seven.io/api/sms", {
            params: {
                to: phone_number,
                text: `Your wePay verification code is: ${otp}`,
                from: process.env.PHONE_NUMBER, // Must be approved sender ID or number
                p: process.env.SEVENAPI,
            },
        });
        // console.log(response)

    return res.status(200).json({
      success: true,
      msg: `OTP sent successfully: ${otp}`,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};

const verifyOtp = async (req, res) => {
  try {
    const { phone_number, otp } = req.body;

    const record = await usermodel.findOne({ phone_number });

    if (!record) {
      return res.status(400).json({
        success: false,
        msg: 'OTP not found for this number',
      });
    }

    const currentTime = new Date();
    if (!record.otp || !record.otpExpiration || record.otpExpiration <= currentTime) {
      return res.status(400).json({
        success: false,
        msg: 'OTP has expired',
      });
    }

    if (record.otp !== String(otp)) {
      return res.status(400).json({
        success: false,
        msg: 'Invalid OTP',
      });
    }

    await usermodel.updateOne(
      { phone_number },
      {
        $set: {
          phone_verified: true,
          otp: null,
          otpExpiration: null,
          updatedAt: new Date(),
        }
      }
    );

    const token = generateToken({
      uid: record.uid,
      phone_number: record.phone_number
    });

    const profile = await userProfile.findOne({ uid: record.uid });

    if (profile) {
      return res.status(200).json({
        success: true,
        msg: 'OTP verified, profile exists. Redirect to login.',
        redirect: 'login',
        token: token,
        user: { userId: record.uid, phone_number: record.phone_number }
      });
    } else {
      return res.status(200).json({
        success: true,
        msg: 'OTP verified, proceed to personal details.',
        redirect: 'PersonalDetails',
        token: token,
        user: { userId: record.uid, phone_number: record.phone_number }
      });
    }

  } catch (error) {
    return res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};


module.exports = { sendOtp, verifyOtp};
