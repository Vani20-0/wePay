const express = require('express');
const dotenv = require('dotenv');
const {TransferFunds} = require('../controllers/FundtransferController');

dotenv.config({path: './.env'});

const router = express.Router(); 

router.use(express.json());
router.post('/send-funds', TransferFunds);

module.exports = router;
