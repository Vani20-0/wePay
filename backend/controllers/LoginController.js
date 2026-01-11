const usermodel = require("../models/usermodel");
const userProfile = require("../models/userProfile");
const dotenv = require('dotenv');
const {generateToken} = require('../middleware/authorization');
const bcrypt = require("bcryptjs");
dotenv.config({path: "../.env"});

const login = async (req, res) => {
  console.log(req.body)
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({
       success: false,
        message: "Phone number/Email and password are required",
      });
    }

    //Determine if identifier is phone number or email
    const isEmail = identifier.includes('@');

    //Logic based on identifier type
    let query;
    if (isEmail) {
      const profile = await userProfile.findOne({ email: identifier }).lean();
      if (!profile) {
        return res.status(404).json({ 
          success: false,
          message: 'User not found' 
        });
      }
      query = { uid: profile.uid };
    } else {
      query = { phone_number: identifier };
    }

    //Verify user exists
    const record = await usermodel.findOne(query).lean();
    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    //Check phone verification for phone login only
    if (!isEmail && !record.phone_verified) {
      return res.status(403).json({
        success: false,
        message: "Phone number not verified",
     });
   }

    //Fetch user profile
    const profile=await userProfile.findOne({uid:record.uid}).lean();
    if(!profile){
      return res.status(404).json({
        success: false,
        message: 'User profile not found',
      });
    }

    //Verify password
    const isPasswordValid=await bcrypt.compare(password,profile.password);
    if(!isPasswordValid){
      return res.status(401).json({
        success: false,
        message: 'Invalid password',
      });
    }

    //Generate token
    const token = generateToken({
      uid: record.uid,
      phone_number: record.phone_number,
      email: profile.email,
    });
    
    //Success response
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token: token,
      user:
       { userId: record.uid,
         phone_number: record.phone_number,
         name: profile.name,
         email: profile.email,
        },
      redirect:'home'
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const loginbiometric = async (req, res) => {
  console.log(req.body);
  try {
    const { identifier } = req.body;

    if (!identifier) {
      return res.status(400).json({
       success: false,
        message: "UID is required",
      });
    }

    const record = await usermodel.findOne({uid:identifier}).lean();
    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    //Check phone verification for phone login only
    if (!record.phone_verified) {
      return res.status(403).json({
        success: false,
        message: "Phone number not verified",
     });
   }

    //Fetch user profile
    const profile=await userProfile.findOne({uid:record.uid}).lean();
    if(!profile){
      return res.status(404).json({
        success: false,
        message: 'User profile not found',
      });
    }

    //Generate token
    const token = generateToken({
      uid: record.uid,
      phone_number: record.phone_number,
      email: profile.email,
    });
    
    //Success response
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token: token,
      user:
       { userId: record.uid,
         phone_number: record.phone_number,
         name: profile.name,
         email: profile.email,
        },
      redirect:'home'
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { login, loginbiometric};
