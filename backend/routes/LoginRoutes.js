const express = require('express');
const dotenv = require('dotenv');
const {login} = require('../controllers/LoginController');

dotenv.config({path: './.env'});

const router = express.Router(); 

router.use(express.json());
router.post('/', login);

module.exports = router;
