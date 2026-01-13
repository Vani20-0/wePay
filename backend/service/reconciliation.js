const UserB = require('../models/userBlock');
const { computeBalance } = require('./balanceService');

const reconcileBalances = async () => {
  const users = await UserB.find({});
  console.log(`[Reconciliation] Checking ${users.length} users...`);

  for (const user of users) {
    const realBalance = await computeBalance(user.walletId);

    if (user.balance !== realBalance) {
      console.warn(`[Reconciliation] Balance mismatch for ${user.walletId}. Snapshot: ${user.balance}, Ledger: ${realBalance}`);
      user.balance = realBalance;
      await user.save();

      console.log(`[Fraud Log] User ${user.walletId} balance auto-corrected.`);
    }
  }
};

module.exports = { reconcileBalances };
