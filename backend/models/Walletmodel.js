const mongoose = require('mongoose');

const walletSchema = new mongoose.Schema({
  uid: {
        type: String,
        required: true,
        ref: 'User',
        unique:true,
  },
  balance: {
      type: Number,
      default: 0,
      min: 0,
      validate: {
        validator: Number.isFinite,
        message: 'Balance must be a finite number'
      }
  },
  currency: {
      type: String,
      default: 'NRP'
  },
  
  // Account controls
  isActive: { 
    type: Boolean, 
    default: true 
  },

  isLocked: { 
    type: Boolean, 
    default: false 
  },

  dailyLimit: { 
    type: Number, 
    default: 10000 
  },

  perTransactionLimit: { 
    type: Number, 
    default: 5000 
  },

  // Audit
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
  updatedAt: { 
    type: Date, 
    default: Date.now 
  },
});

// Index for performance
walletSchema.index({ 
  isActive: 1, 
  isLocked: 1 
});

walletSchema.index({ 
  balance: 1 
});

module.exports = mongoose.model('Wallet', walletSchema);