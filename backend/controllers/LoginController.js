const usermodel = require("../models/usermodel");
const userProfile = require("../models/userProfile");
const dotenv = require('dotenv');
const {generateToken} = require('../middleware/authorization');
const bcrypt = require("bcryptjs");
dotenv.config({path: "../.env"});

const login = async (req, res) => {
  try {
    const { phone_number,password } = req.body;

    //Verify user exists
    const record = await usermodel.findOne({ phone_number });
    if (!record) {
      return res.status(400).json({
        success: false,
        msg: 'User not found',
      });
    }

    if (!record.phone_verified) {
      return res.status(403).json({
        success: false,
        msg: "Phone number not verified",
     });
   }

    //Fetch user profile
    const profile=await userProfile.findOne({uid:record.uid});
    if(!profile){
      return res.status(400).json({
        success: false,
        msg: 'User profile not found',
      });
    }

    //Verify password
    const isPasswordValid=await bcrypt.compare(password,profile.password);
    if(!isPasswordValid){
      return res.status(400).json({
        success: false,
        msg: 'Invalid password',
      });
    }

    //Generate token
    const token = generateToken({
      uid: record.uid,
      phone_number: record.phone_number
    });
    
    //Success response
    return res.status(200).json({
      success: true,
      msg: 'Login successful',
      token: token,
      user:
       { userId: record.uid,
         phone_number: record.phone_number,
         name: profile.name,
         email: profile.email,
        },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};

module.exports = { login};
