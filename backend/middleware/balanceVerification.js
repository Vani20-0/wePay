const { computeBalance } = require('../service/balanceService');
const UserB = require('../models/userBlock');

const balanceVerification = async (req, res, next) => {
  try {
    const { from } = req.body.tx;

    if (!from) {
      return res.status(400).json({ error: 'Transaction sender missing' });
    }

    const sender = await UserB.findOne({ walletId: from });
    if (!sender) {
      return res.status(404).json({ error: 'Sender not found' });
    }

    const actualBalance = await computeBalance(from);

    if (sender.balance !== actualBalance) {
      console.warn(`Balance mismatch detected for ${from}. Snapshot: ${sender.balance}, Ledger: ${actualBalance}`);
      // Optionally auto-correct:
      sender.balance = actualBalance;
      await sender.save();
    }
    next();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = balanceVerification;
