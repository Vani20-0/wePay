const crypto = require('crypto');
const mongoose = require('mongoose');
const Wallet = require('../models/wallet');
const UserProfile = require('../models/userProfile');
const Transaction = require('../models/transaction');
const Blockchain = require('../blockchain/blockchain');
const { signData, verifySignature } = require('../utils/signature');
const { unlockPrivateKey } = require('../utils/auth');
const { computeBalance } = require('../service/balanceService');

const sendTransaction = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const { to, amount, pin, password } = req.body;
    const uid = req.user.uid;

    if (!to || !amount || amount <= 0) {
      return res.status(400).json({ error: 'Invalid to or amount' });
    }

    if ((pin && password) || (!pin && !password)) {
      return res.status(400).json({ error: 'Provide either pin or password' });
    }

    const sender = await Wallet.findOne({ uid });
    const receiver = await Wallet.findOne({ walletId: to });
    const user = await UserProfile.findOne({ uid });

    if (!sender || !receiver || !user) {
      return res.status(404).json({ error: 'Wallet/User not found' });
    }

    const balance = await computeBalance(sender.walletId);
    if (balance < amount) {
      return res.status(400).json({ error: 'Insufficient balance' });
    }

    const txNonce = sender.nonce;

    const lastTx = await Transaction.findOne({ from: sender.walletId })
      .sort({ nonce: -1 });

    if (lastTx && txNonce <= lastTx.nonce) {
      return res.status(400).json({ error: 'Replay attack detected' });
    }

    const privateKey = await unlockPrivateKey({
      wallet: sender,
      pin,
      password
    });

    const tx = {
      txId: crypto.randomUUID(),
      from: sender.walletId,
      to: receiver.walletId,
      amount,
      nonce: txNonce,
      timestamp: Date.now()
    };

    const signature = signData(tx, privateKey);

    if (!verifySignature(tx, signature, privateKey)) {
      return res.status(400).json({ error: 'Invalid signature' });
    }

    let block;
    try {
      block = Blockchain.addBlock({
        txId: tx.txId,
        from: tx.from,
        to: tx.to,
        amount,
        timestamp: tx.timestamp
      });
    } catch (e) {
      return res.status(500).json({
        error: 'Blockchain failure',
        details: e.message
      });
    }

    session.startTransaction();

    await Wallet.updateOne(
      { uid },
      { $inc: { nonce: 1 } },
      { session }
    );

    await Transaction.create([{
      ...tx,
      signature,
      blockHash: block.hash,
      status: 'SETTLED'
    }], { session });

    await session.commitTransaction();
    session.endSession();

    return res.json({
      success: true,
      txId: tx.txId,
      blockHash: block.hash
    });

  } catch (err) {
    await session.abortTransaction();
    session.endSession();

    console.error('Transaction failed:', err);
    return res.status(500).json({ error: err.message });
  }
};

module.exports = { sendTransaction };
