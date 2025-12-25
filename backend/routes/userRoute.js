const express = require('express');
const dotenv = require('dotenv');
const {sendOtp, verifyOtp, profile} = require('../controllers/userController');

dotenv.config({path: './.env'});

const router = express.Router(); 

router.use(express.json());
router.post('/send-otp', sendOtp);
router.post('/verify-otp', verifyOtp);

module.exports = router;
