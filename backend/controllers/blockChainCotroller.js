const blockchain = require('../config/blockchain');

const getBlockchain = (req, res) => {
  res.json({
    length: blockchain.chain.length,
    chain: blockchain.chain
  });
};

module.exports = { getBlockchain };
