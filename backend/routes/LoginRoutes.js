const express = require('express');
const dotenv = require('dotenv');
const {login, loginbiometric} = require('../controllers/LoginController');

dotenv.config({path: './.env'});

const router = express.Router(); 

router.use(express.json());
router.post('/', login);
router.post('/biometric', loginbiometric)

module.exports = router;
