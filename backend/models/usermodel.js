const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const userschema = new mongoose.Schema({
    uid: {
        type: String,
        unique: true,
        required: true,
        default: uuidv4
    },
    phone_number: {
        type: String,
        required: true,
        unique: true,
        index: true,
    },
    phone_verified: {
        type: Boolean,
        default: false,
    },
    otp:{
        type: String,
        required: false,
    },
    otpExpiration: {
        type: Date,
        default: () => new Date(Date.now() + 5 * 60 * 1000)     //Expiration in 5 minutes
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt:{
        type: Date,
        default: Date.now,
    }
})

module.exports = mongoose.model('User', userschema);
