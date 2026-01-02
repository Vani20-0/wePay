const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  sender: {
        type: String,
        required: true,
        ref: 'User',
        index: true
  },

  receiver: {
       type: String,
       ref: 'User',
       required: true,
       index: true
  },
  
  amount: {
       type: Number,
       required: true,
  },

  currency: { 
       type: String, 
       default: 'NPR' 
  },

  status: {
       type: String,
       enum: ['pending', 'completed', 'failed', 'reversed'],
       default: 'pending'
  },

  type: {
       type: String,
       enum: ['transfer', 'deposit', 'withdrawal'],
       default: 'transfer'
  },
  
  // Balance snapshot for auditing
  senderBalanceBefore: Number,
  senderBalanceAfter: Number,
  receiverBalanceBefore: Number,
  receiverBalanceAfter: Number,
  
  // Metadata
  description: String,
  
  // For future blockchain integration
  blockchainTxHash: { 
       type: String, 
       sparse: true 
  },

  blockchainStatus: {
       type: String,
       enum: ['not_sent', 'pending', 'confirmed', 'failed'],
       default: 'not_sent'
  },
  
  // Timestamps
  createdAt: { 
       type: Date, 
       default: Date.now, index: true 
  }
});

// Compound indexes for common queries
transactionSchema.index
({ 
  sender: 1, 
  createdAt: -1 
});
transactionSchema.index
({ 
  receiver: 1, 
  createdAt: -1 
});
transactionSchema.index
({ 
  status: 1, 
  createdAt: -1 
});

module.exports = mongoose.model('Transaction', transactionSchema);