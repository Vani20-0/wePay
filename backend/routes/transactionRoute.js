const express = require('express');
const router = express.Router();
const { verifyTransaction } = require('../controllers/transactionController');
const balanceVerification = require('../middleware/balanceVerification');

router.post('/verify', balanceVerification, verifyTransaction);

module.exports = router;
