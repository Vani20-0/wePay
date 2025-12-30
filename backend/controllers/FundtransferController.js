const mongoose = require('mongoose');
const Wallet = require('../models/Walletmodel');
const Transaction = require('../models/Transactionmodel');

const TransferFunds = async (senderId, receiverId, amount, description = '') => {
  const session = await mongoose.startSession();
  
  try {
    // Validation
    if (amount <= 0) {
      throw new Error('Amount must be positive');
    }
    
    if (senderId.toString() === receiverId.toString()) {
      throw new Error('Cannot transfer to yourself');
    }

    session.startTransaction();

    // Atomicity: lock and deduct from sender
    const senderUpdate = await Wallet.findOneAndUpdate(
      {
        _id: senderId,
        balance: { $gte: amount },
        isActive: true,
        isLocked: { $ne: true }
      },
      {
        $inc: { balance: -amount },
        $set: { updatedAt: new Date() }
      },
      {
        session,
        new: true, // Return updated document
        select: 'balance email name' // Return only needed fields for efficient memory use
      }
    );

    if (!senderUpdate) {
      throw new Error('Insufficient balance or sender account issue');
    }

    // Atomicity: lock and credit to receiver
    const receiverUpdate = await Wallet.findOneAndUpdate(
      {
        _id: receiverId,
        isActive: true,
        isLocked: { $ne: true }
      },
      {
        $inc: { balance: amount },
        $set: { updatedAt: new Date() }
      },
      {
        session,
        new: true
      }
    );

    if (!receiverUpdate) {
      throw new Error('Receiver account not found or inactive');
    }

    //Create transaction record, ledger entry for blockchain 
    const transaction = await Transaction.create([{
      sender: senderId,
      receiver: receiverId,
      amount,
      currency: 'NRP',
      status: 'completed',
      description,
      type: 'transfer',
      
      // Balance snapshots for audit
      senderBalanceBefore: senderUpdate.balance + amount, // Before deduction
      senderBalanceAfter: senderUpdate.balance,
      receiverBalanceBefore: receiverUpdate.balance - amount,
      receiverBalanceAfter: receiverUpdate.balance,
      
      // Metadata
      ipAddress: req?.ip, //to see if request arrived from a new location, shows suspicious activity
      userAgent: req?.headers['user-agent'],
      timestamp: new Date()
    }], { session });

    // Commit transaction
    await session.commitTransaction();

    return {
      success: true,
      transactionId: transaction[0]._id,
      newBalance: senderUpdate.balance,
      receiverName: receiverUpdate.name,
      timestamp: transaction[0].timestamp
    };

  } catch (error) {
    // rollback transaction on error
    if (session.inTransaction()) {
      await session.abortTransaction();
    }
    
    console.error('Transfer failed:', {
      senderId,
      receiverId,
      amount,
      error: error.message,
      timestamp: new Date()
    });
    
    // To distinguish between business and system errors
    const isBusinessError = [
      'Insufficient balance',
      'Receiver account not found',
      'Amount must be positive'
    ].some(msg => error.message.includes(msg));
    
    throw {
      message: error.message,
      code: isBusinessError ? 'BUSINESS_ERROR' : 'SYSTEM_ERROR',
      retryable: !isBusinessError
    };
    
  } finally {
    session.endSession();
  }
}