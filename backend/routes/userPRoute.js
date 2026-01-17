const express = require('express');
const dotenv = require('dotenv');
const upload = require("../config/multerConfig");
const {createUserProfile, getUserProfile} = require('../controllers/userPController');
const { computeBalance } = require('../service/balanceService');
const {verifyToken} = require("../middleware/authorization");

dotenv.config({path: './.env'});

const router = express.Router(); 

router.use(express.json());
router.post(
  "/create",
  verifyToken,
  upload.single("image"),
  createUserProfile
);  
router.get('/get-profile', verifyToken, getUserProfile);

router.get('/balance/:walletId', async (req, res) => {
  const balance = await computeBalance(req.params.walletId);
  res.json({ balance });
});

module.exports = router;
