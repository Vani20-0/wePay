const express = require('express');
const dotenv = require('dotenv');
const upload = require("../config/multerConfig");
const {createUserProfile, getUserProfile} = require('../controllers/userPController');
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

module.exports = router;
