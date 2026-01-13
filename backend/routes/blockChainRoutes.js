const express = require('express');
const router = express.Router();
const { getBlockchain } = require('../controllers/blockChainCotroller');

router.get('/chain', getBlockchain);

module.exports = router;
