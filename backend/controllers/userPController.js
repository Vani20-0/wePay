const UserProfile = require('../models/userProfile');
const bcrypt = require("bcrypt");
const crypto = require('crypto');
const UserB = require('../models/userBlock');

const generateKeyPair = () => {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('ec', {
    namedCurve: 'secp256k1', // used in Bitcoin & Ethereum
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

    exists = await UserB.exists({ walletId });
  }

  return walletId;
};


const createUserProfile = async (req, res) => {
  try {
    const { name, email, dob, gender, password } = req.body;
    const uid = req.user.uid;

    if (!name || !email || !dob || !gender || !password) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required',
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const profile = await UserProfile.create({
      uid,
      name,
      email,
      dob: new Date(dob),
      gender,
      password: hashedPassword,
    });

    const walletId = await generateWalletId(dob);
    console.log(walletId)

    const { publicKey, privateKey } = generateKeyPair();

    const privateKeyHash = crypto
      .createHash('sha256')
      .update(privateKey)
      .digest('hex');
    console.log(privateKey)

    await UserB.create({
      uid,
      name,
      walletId,
      balance: 0,
      publicKey,
      privateKeyHash,
    });

    res.status(201).json({
      success: true,
      message: 'Profile and wallet created successfully',
      walletId,
      publicKey
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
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
