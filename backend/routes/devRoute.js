const express = require('express');
const router = express.Router();
const { signTransactionDev } = require('../controllers/devController');
const { devDeposit } = require('../controllers/devController');

router.post('/deposit', devDeposit);
router.post('/sign', signTransactionDev);

module.exports = router;
