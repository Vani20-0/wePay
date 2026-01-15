const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    txId: { 
        type: String, 
        unique: true, 
        required: true 
    },
    from: { 
        type: String, 
        required: true 
    },
    to: { 
        type: String, 
        required: true 
    },
    amount: { 
        type: Number, 
        required: true 
    },
    nonce: { 
        type: Number, 
        required: true,
        default: 0
    },
    type: {
        type: String,
        enum: ['TRANSFER', 'DEPOSIT', 'MINT'],
        default: 'TRANSFER'
    },
    timestamp: { 
        type: Number, 
        required: true 
    },
    signature: { 
        type: String, 
        required: function () {
            return this.type === 'TRANSFER';
        }
    },
    status: {
        type: String,
        enum: ['PENDING', 'VERIFIED', 'SETTLED', 'FAILED'],
        default: 'PENDING'
    },
  blockHash: String
});

module.exports = mongoose.model('Transaction', transactionSchema);
