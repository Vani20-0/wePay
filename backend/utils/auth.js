const bcrypt = require('bcrypt');
const { decryptPrivateKey } = require('./crypto');

async function unlockPrivateKey({ wallet, pin, password }) {
  try {
    if (pin) {
      const validPin = await bcrypt.compare(pin, wallet.pinHash);
      if (!validPin) {
        throw new Error('INVALID_CREDENTIALS');
      }
      return decryptPrivateKey(wallet.encryptedPrivateKey, pin);
    }
    
    if (password) {
      const validPassword = await bcrypt.compare(password, wallet.passwordHash);
      if (!validPassword) {
        throw new Error('INVALID_CREDENTIALS');
      }
      return decryptPrivateKey(wallet.encryptedPrivateKey, password);
    }
    
    throw new Error('CREDENTIALS_REQUIRED');
  } catch (error) {
    if (error.message === 'INVALID_CREDENTIALS' || error.message === 'CREDENTIALS_REQUIRED') {
      throw error;
    }
    throw new Error('UNLOCK_FAILED');
  }
}

module.exports = { unlockPrivateKey };