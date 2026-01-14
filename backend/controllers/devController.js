const crypto = require('crypto');
const Transaction = require('../models/Transaction');
const UserB = require('../models/userBlock');
const blockchain = require('../config/blockchain');
const { SYSTEM_WALLET } = require('../config/System');

const signTransactionDev = (req, res) => {
  try {
    const { tx, privateKey } = req.body;

    if (!tx || !privateKey) {
      return res.status(400).json({ error: 'tx and privateKey required' });
    }

    const canonicalString =
      `${tx.txId}|${tx.from}|${tx.to}|${tx.amount}|${tx.nonce}|${tx.timestamp}`;

    const sign = crypto.createSign('SHA256');
    sign.update(canonicalString);
    sign.end();

    const signature = sign.sign(privateKey, 'hex');

    res.json({ signature });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


const devDeposit = async (req, res) => {
  try {
    const { walletId, amount } = req.body;

    if (!walletId || amount <= 0) {
      return res.status(400).json({ error: 'Invalid deposit request' });
    }

    const user = await UserB.findOne({ walletId });
    if (!user) {
      return res.status(404).json({ error: 'Wallet not found' });
    }

    const tx = {
      txId: crypto.randomUUID(),
      type: 'DEPOSIT',
      from: SYSTEM_WALLET,
      to: walletId,
      amount,
      nonce: Date.now(),
      timestamp: Date.now()
    };

    const savedTx = await Transaction.create({
      ...tx,
      status: 'SETTLED'
    });

    const block = blockchain.addBlock(tx);

    savedTx.blockHash = block.hash;
    await savedTx.save();

    res.json({
      success: true,
      message: 'Deposit successful',
      txId: tx.txId,
      blockHash: block.hash
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal error' });
  }
};

module.exports = { signTransactionDev, devDeposit };
