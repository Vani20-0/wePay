const mongoose = require('mongoose');

const walletSchema = new mongoose.Schema({
    uid: { 
      type: String, 
      required: true,
      unique: true 
    },
    walletId: { 
      type: String, 
      unique: true, 
      required: true 
    },
    nonce:{
      type:String,
      required: true,
      default:0
    },
    publicKey: { 
      type: String, 
      required: true 
    },
    encryptedPrivateKey: { 
      type: String, 
      required: true 
    },
    pinHash: { 
      type: String, 
    },
    passwordHash:{
      type: String, 
      required: true
    }
});

module.exports = mongoose.model('Wallet', walletSchema);
