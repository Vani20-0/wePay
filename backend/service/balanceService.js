const Transaction = require('../models/Transaction');

async function computeBalance(walletId) {
  const incoming = await Transaction.aggregate([
    { $match: { to: walletId, status: 'SETTLED' } },
    { $group: { _id: null, total: { $sum: '$amount' } } }
  ]);

  const outgoing = await Transaction.aggregate([
    { $match: { from: walletId, status: 'SETTLED' } },
    { $group: { _id: null, total: { $sum: '$amount' } } }
  ]);

  return (incoming[0]?.total || 0) - (outgoing[0]?.total || 0);
}

module.exports = { computeBalance };
