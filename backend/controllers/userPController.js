const UserProfile = require('../models/userProfile');
const User=require('../models/usermodel')
const bcrypt = require("bcrypt");
const crypto = require('crypto');
const Wallet = require('../models/wallet');
const { default: mongoose } = require('mongoose');
const { encryptPrivateKey } = require('../utils/crypto');
const KYC = require('../models/kycmodel');
const uploadToCloudinary = require('../utils/cloudinaryUpload');

const generateKeyPair = () => {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('ec', {
    namedCurve: 'secp256k1', 
    publicKeyEncoding: {
      type: 'spki',
      format: 'pem'
    },
    privateKeyEncoding: {
      type: 'pkcs8',
      format: 'pem'
    }
  });

  return { publicKey, privateKey };
};

const generateWalletId = async (dob) => {
  const date = new Date(dob);

  const year = date.getFullYear().toString();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  let walletId;
  let exists = true;

  while (exists) {
    const random = Math.floor(1000 + Math.random() * 9000);
    walletId = `${year}${month}${day}${random}`;

    exists = await Wallet.exists({ walletId });
  }

  return walletId;
};

const createUserProfile = async (req, res, next) => {
  const session = await mongoose.startSession();
  const SESSION_TIMEOUT = 20000; // 10 seconds
  const BCRYPT_ROUNDS = 12; 
  const sessionTimeout = setTimeout(async () => {
    if (session.inTransaction()) {
      await session.abortTransaction();
      session.endSession();
    }
  }, SESSION_TIMEOUT);
  
  try {
    session.startTransaction();
    
    const { name, email, dob, gender, password} = req.body;
    const uid = req.user?.uid;
    const phone_number = req.user?.phone_number;
    console.log(req.user)
    
    if (!uid) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }
    
    const existingProfile = await UserProfile.findOne({ uid }).session(session);
    if (existingProfile) {
      await session.abortTransaction();
      return res.status(409).json({
        success: false,
        message: 'Profile already exists'
      });
    }
    
    const emailExists = await UserProfile.exists({ email });
    if (emailExists) {
      await session.abortTransaction();
      return res.status(409).json({
        success: false,
        message: 'Email already registered'
      });
    }
    
    const hashedPassword = await bcrypt.hash(password, BCRYPT_ROUNDS);
    
    const [profile] = await UserProfile.create([{
      uid,
      name,
      email,
      phone_number,
      dob,
      gender,
    }], { session });
    
    const walletId = await generateWalletId(dob);
    const { publicKey, privateKey } = generateKeyPair();
    
    const encryptedPrivateKey = encryptPrivateKey(privateKey, password);
    
    await Wallet.create([{
      uid,
      walletId,
      nonce: 0,
      publicKey,
      encryptedPrivateKey,
      passwordHash: hashedPassword,
      createdAt: new Date(),
      isActive: true
    }], { session });
    
    await session.commitTransaction();
    clearTimeout(sessionTimeout);
    session.endSession();
    
    console.info(`Profile created for UID: ${uid}`);
    
    res.status(201).json({
      success: true,
      message: 'Profile and wallet created successfully',
      data: {
        walletId,
        publicKey: publicKey.substring(0, 50) + '...'
      }
    });
    
  } catch (error) {
    clearTimeout(sessionTimeout);
    
    if (session.inTransaction()) {
      await session.abortTransaction();
    }
    session.endSession();
    
    console.error('Profile creation error:', {
      uid: req.user?.uid,
      error: error.message,
      timestamp: new Date().toISOString()
    });
    
    if (error.message.includes('Invalid') || error.message.includes('must be')) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
    
    if (error.message === 'Email already registered' || error.message === 'Profile already exists') {
      return res.status(409).json({
        success: false,
        message: error.message
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'An error occurred while creating profile'
    });
  }
};

const getUserProfile = async (req, res) => {
  try {
    const uid = req.user.uid;
    if (!uid) {
      return res.status(400).json({
        status: 'fail',
        message: 'User ID (uid) is required.',
      });
    }
    const user=await User.findOne({uid});
    const userProfile = await UserProfile.findOne({uid});
    const wallet = await Wallet.findOne({uid});
    if (!userProfile) {
      return res.status(404).json({
        status: 'fail',
        message: 'User profile not found.',
      });
    }

    if (!wallet) {
      return res.status(404).json({
        status: 'fail',
        message: 'Wallet not found.',
      });
    }

    res.status(200).json({
      status: 'success',
      walletId: wallet.walletId,
      profile:{
      name: userProfile.name,
      email: userProfile.email,
      stats: {
      transactions: 156,
      received: 2100,
      sent: 5600
  },
      accountInfo: {
      phoneNumber: user.phone_number,
      verified: user.phone_verified
  },
      kycVerified: true
      }
    });
  } catch (error) {
    return next(error);
  }
};

const submitKYC = async (req, res) => {
  try {
    const uid = req.user.uid;
    const {
      fullName,
      dob,
      nationality,
      idType,
      idNumber,
      residentialAddress,
      city,
      postalCode
    } = req.body;

    const existingKYC = await KYC.findOne({ uid });
    if (existingKYC) {
      return res.status(400).json({
        success: false,
        message: 'KYC already submitted'
      });
    }

    if (!req.files?.documentImage || !req.files?.selfieImage) {
      return res.status(400).json({
        success: false,
        message: 'Document image and selfie are required'
      });
    }

    // Upload to Cloudinary
    const documentUpload = await uploadToCloudinary(
      req.files.documentImage[0].buffer,
      'kyc/documents'
    );

    const selfieUpload = await uploadToCloudinary(
      req.files.selfieImage[0].buffer,
      'kyc/selfies'
    );

    const kyc = new KYC({
      uid,
      fullName,
      dob,
      nationality,
      idType,
      idNumber,
      address: {
        residentialAddress,
        city,
        postalCode
      },
      documentImage: documentUpload.secure_url,
      selfieImage: selfieUpload.secure_url
    });

    await kyc.save();

    return res.status(201).json({
      success: true,
      message: 'KYC submitted successfully',
      data: kyc
    });

  } catch (error) {
    console.error('KYC Upload Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

module.exports = {createUserProfile, getUserProfile, submitKYC};
