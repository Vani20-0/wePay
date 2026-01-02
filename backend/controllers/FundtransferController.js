const mongoose = require('mongoose');
const Wallet = require('../models/Walletmodel');
const userProfile = require("../models/userProfile");
const Transaction = require('../models/Transactionmodel');

const TransferFunds = async (senderId, receiverId, amount, description = '') => {
  const session = await mongoose.startSession();
  
  try {
    // Validation
    if (amount <= 0) {
      throw new Error('Amount must be positive');
    }
    
    if (senderId === receiverId) {
      throw new Error('Cannot transfer to yourself');
    }

    const senderprofile = await userProfile.findOne({ uid: senderId }).lean();
    if (!senderprofile) throw new Error('Sender not found');

    const receiverprofile = await userProfile.findOne({ uid: receiverId }).lean();
    if (!receiverprofile) throw new Error('Receiver not found');

    session.startTransaction();

    // Atomicity: lock and deduct from sender
    const senderUpdate = await Wallet.findOneAndUpdate(
      {
        uid: senderId,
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
      }
    );

    if (!senderUpdate) {
      throw new Error('Insufficient balance or sender account issue');
    }

    // Atomicity: lock and credit to receiver
    const receiverUpdate = await Wallet.findOneAndUpdate(
      {
        uid: receiverId,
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
    throw error;
  } finally {
    session.endSession();
  }
};

module.exports = {TransferFunds};