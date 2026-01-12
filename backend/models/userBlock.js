const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    uid: { 
      type: String, 
      unique: true 
    },
    name: { 
      type: String, 
      required: true 

    },
    walletId: { 
      type: String, 
      unique: true, 
      required: true 
    },
    balance: { 
      type: Number, 
      default: 0 
    },
    publicKey: { 
      type: String, 
      required: true 
    },
    privateKeyHash: { 
      type: String, 
      required: true 
    }
});

module.exports = mongoose.model('UserB', userSchema);
