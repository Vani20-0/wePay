const express = require('express');
const router = express.Router();
const { sendTransaction } = require('../controllers/transactionController');
const {verifyToken} = require('../middleware/authorization');

router.post('/send-money', verifyToken, sendTransaction);

module.exports = router;
