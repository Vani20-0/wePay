const UserProfile = require('../models/userProfile');
const bcrypt = require("bcrypt");

const createUserProfile = async (req, res) => {
  try {
    const {
      name,
      email,
      dob,
      gender,
      password,
      balance
    } = req.body;

    const uid = req.user.uid;

    if (!name || !email || !dob || !gender || !password) {
      return res.status(400).json({
        success: false,
        message:
          'Name, email, date of birth, gender, and password are required',
      });
    }

    // //Image file handling
    // if(!req.file){
    //   return res.status(400).json({
    //     success: false,
    //     message: 'Profile image is required',
    //   });
    // }

    // const existingProfile = await UserProfile.findOne({uid});
    // if (existingProfile) {
    //   return res.status(409).json({
    //     success: false,
    //     message: 'Profile already exists for this user',
    //   });
    // }

    // //Image URL
    // const imageUrl = `/uploads/${req.file.filename}`;

    //Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const userProfile = new UserProfile({
      uid,
      name,
      email,
      dob: new Date(dob),
      gender,
      //imageUrl,
      password: hashedPassword,
      balance: balance || 0,
    });

    const savedProfile = await userProfile.save();

    res.status(201).json({
      success: true,
      message: 'Profile created successfully',
      data: {
        profileId: savedProfile._id,
        profile: savedProfile,
      },
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getUserProfile = async (req, res) => {
  try {
    const uid = req.user.uid;
    console.log(uid)
    if (!uid) {
      return res.status(400).json({
        status: 'fail',
        message: 'User ID (uid) is required.',
      });
    }

    const userProfile = await UserProfile.findOne({uid});

    if (!userProfile) {
      return res.status(404).json({
        status: 'fail',
        message: 'User profile not found.',
      });
    }

    res.status(200).json({
      status: 'success',
      data: userProfile,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {createUserProfile, getUserProfile};
