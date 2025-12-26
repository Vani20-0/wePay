const express = require('express');
const dotenv = require('dotenv');
const {login} = require('../controllers/userPController');

dotenv.config({path: './.env'});

const router = express.Router(); 

router.use(express.json());
router.post('/login', login);

module.exports = router;
