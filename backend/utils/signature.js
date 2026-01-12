const crypto = require('crypto');

exports.signData = (data, privateKey) => {
  return crypto
    .createHmac('sha256', privateKey)
    .update(JSON.stringify(data))
    .digest('hex');
};

exports.verifySignature = (data, signature, privateKey) => {
  const hash = crypto
    .createHmac('sha256', privateKey)
    .update(JSON.stringify(data))
    .digest('hex');

  return hash === signature;
};
