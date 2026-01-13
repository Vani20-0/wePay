const crypto = require('crypto');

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

module.exports = { signTransactionDev };
