const express = require('express');
const router = express.Router();
const { signTransactionDev } = require('../controllers/devController');

router.post('/sign', signTransactionDev);

module.exports = router;
