const mongoose = require('mongoose');

const userProfileSchema = new mongoose.Schema({
   uid: {
        type: String,
        required: true,
        ref: 'User',
        unique:true,
    },
    name: {
        type: String,
        required: true,
    },
    email:{
        type:String,
        required:true,
    },
    dob: {
        type: Date,
        required: true,
    },
    address: {
        type: String,
        required: true,
    },
    gender: {
        type: String,
        required: true,
        enum: ['Male', 'Female', 'Other'],
    },
    imageUrl: {
        type: String,
        required: true,
    },
    password:{
        type:String,
        required:true,
    },
    balance:{
        type:Number,
        default:0,
    },
},
    {
    timestamps: true
    }
)

module.exports = mongoose.model('UserProfile', userProfileSchema);
