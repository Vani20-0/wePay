const mongoose = require('mongoose');

const ForgotPasswordschema = new mongoose.Schema({
    uid: {
        type: String,
        required: true,
        ref: 'User',
        unique:true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        index: true,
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

module.exports = mongoose.model('ForgotPassword', ForgotPasswordschema);
