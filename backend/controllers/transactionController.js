const crypto = require('crypto');
const Transaction = require('../models/Transaction');
const UserB = require('../models/userBlock');
const blockchain = require('../config/blockchain');

const verifyTransaction = async (req, res) => {
  try {
    const { tx, signature } = req.body;

    // tx structure validation
    if (!tx || !signature) {
      return res.status(400).json({ error: 'Invalid payload' });
    }

    const { txId, from, to, amount, nonce, timestamp } = tx;

    const sender = await UserB.findOne({ walletId: from });
    const receiver = await UserB.findOne({ walletId: to });

    if (!sender || !receiver) {
      return res.status(404).json({ error: 'Sender or Receiver not found' });
    }

    const canonicalString = `${txId}|${from}|${to}|${amount}|${nonce}|${timestamp}`;

    const verify = crypto.createVerify('SHA256');
    verify.update(canonicalString);
    verify.end();

    const isValid = verify.verify(sender.publicKey, signature, 'hex');

    if (!isValid) {
      return res.status(400).json({ error: 'Invalid signature' });
    }

    const lastTx = await Transaction.findOne({ from }).sort({ nonce: -1 });

    if (lastTx && nonce <= lastTx.nonce) {
      return res.status(400).json({ error: 'Replay / double spend detected' });
    }

    if (sender.balance < amount) {
      return res.status(400).json({ error: 'Insufficient balance' });
    }

    sender.balance -= amount;
    receiver.balance += amount;

    await sender.save();
    await receiver.save();

    const transaction = await Transaction.create({
      txId,
      from,
      to,
      amount,
      nonce,
      timestamp,
      signature,
      status: 'VERIFIED'
    });

    const block = blockchain.addBlock({
      txId,
      from,
      to,
      amount,
      timestamp
    });

    transaction.blockHash = block.hash;
    transaction.status = 'SETTLED';
    await transaction.save();

    return res.status(200).json({
      success: true,
      message: 'Transaction completed successfully',
      blockHash: block.hash
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  verifyTransaction
};
