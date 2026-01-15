const crypto = require('crypto');

function canonicalize(tx) {
  return `${tx.txId}|${tx.from}|${tx.to}|${tx.amount}|${tx.nonce}|${tx.timestamp}`;
}

exports.signData = (tx, privateKey) => {
  const sign = crypto.createSign('SHA256');
  sign.update(canonicalize(tx));
  sign.end();
  return sign.sign(privateKey, 'hex');
};

exports.verifySignature = (tx, signature, publicKey) => {
  const verify = crypto.createVerify('SHA256');
  verify.update(canonicalize(tx));
  verify.end();
  return verify.verify(publicKey, signature, 'hex');
};
