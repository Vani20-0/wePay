const express = require('express');
const dotenv = require('dotenv');
const {login, loginbiometric, refreshAccessToken} = require('../controllers/LoginController');
const { generateRefreshToken, verifyToken } = require('../middleware/authorization');

dotenv.config({path: './.env'});

const router = express.Router(); 

router.use(express.json());
router.post('/', login);
router.post('/biometric', loginbiometric)
router.post("/refresh", refreshAccessToken);

module.exports = router;
