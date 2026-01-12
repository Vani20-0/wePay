const crypto = require('crypto');

const signTransaction = (canonicalString, privateKey) => {
  const sign = crypto.createSign('SHA256');
  sign.update(canonicalString);
  sign.end();
  return sign.sign(privateKey, 'hex');
};

const verifySignature = (canonicalString, signature, publicKey) => {
  const verify = crypto.createVerify('SHA256');
  verify.update(canonicalString);
  verify.end();
  return verify.verify(publicKey, signature, 'hex');
};
