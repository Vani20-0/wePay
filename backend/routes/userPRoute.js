const express = require('express');
const dotenv = require('dotenv');
const upload = require("../middlewares/upload");
const {createUserProfile} = require('../controllers/userPController');

dotenv.config({path: './.env'});

const router = express.Router(); 

router.use(express.json());
router.post(
  "/profile",
  upload.single("image"), // frontend field name is given by image
  createUserProfile
);

module.exports = router;
