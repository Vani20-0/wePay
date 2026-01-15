const crypto = require('crypto');
const ALGO = 'aes-256-gcm';
const IV_LENGTH = 16;
const AUTH_TAG_LENGTH = 16;
const SCRYPT_N = 16384;
const SCRYPT_R = 8;
const SCRYPT_P = 1;

const signTransaction = (canonicalString, privateKey) => {
  try {
    const sign = crypto.createSign('SHA256');
    sign.update(canonicalString);
    sign.end();
    return sign.sign(privateKey, 'hex');
  } catch (error) {
    throw new Error('Transaction signing failed');
  }
};

const encryptPrivateKey = (privateKey, secret) => {
  if (!privateKey || !secret) {
    throw new Error('Private key and secret are required');
  }

  try {
    const salt = crypto.randomBytes(32);
    
    const key = crypto.scryptSync(secret, salt, 32, {
      N: SCRYPT_N,
      r: SCRYPT_R,
      p: SCRYPT_P
    });
    
    const iv = crypto.randomBytes(IV_LENGTH);
    const cipher = crypto.createCipheriv(ALGO, key, iv);
    
    let encrypted = cipher.update(privateKey, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    const tag = cipher.getAuthTag().toString('hex');
    
    // Return format: iv:salt:tag:encrypted
    return `${iv.toString('hex')}:${salt.toString('hex')}:${tag}:${encrypted}`;
  } catch (error) {
    throw new Error('Encryption failed');
  }
};

const decryptPrivateKey = (encrypted, secret) => {
  if (!encrypted || !secret) {
    throw new Error('Encrypted data and secret are required');
  }

  try {
    const parts = encrypted.split(':');
    if (parts.length !== 4) {
      throw new Error('Invalid encrypted data format');
    }
    
    const [ivHex, saltHex, tagHex, encryptedData] = parts;
    
    const key = crypto.scryptSync(secret, Buffer.from(saltHex, 'hex'), 32, {
      N: SCRYPT_N,
      r: SCRYPT_R,
      p: SCRYPT_P
    });
    
    const decipher = crypto.createDecipheriv(
      ALGO,
      key,
      Buffer.from(ivHex, 'hex')
    );
    
    decipher.setAuthTag(Buffer.from(tagHex, 'hex'));
    
    let decrypted = decipher.update(encryptedData, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  } catch (error) {
    throw new Error('Decryption failed');
  }
};

module.exports = {signTransaction, encryptPrivateKey, decryptPrivateKey};