const express = require('express');
const dotenv = require('dotenv');
const {sendOtp, resetPassword} = require('../controllers/ForgotPasswordController');

dotenv.config({path: './.env'});

const router = express.Router(); 

router.use(express.json());
router.post('/send-otp', sendOtp);
router.post('/reset-password', resetPassword);

module.exports = router;
