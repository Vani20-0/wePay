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
    phone_number:{
        type: Number,
        required: true,
    },
    email:{
        type: String,
        required:true,
    },
    dob: {
        type: Date,
        required: true,
    },
    gender: {
        type: String,
        required: true,
        enum: ['Male', 'Female', 'Other'],
    },
},
    {
    timestamps: true
    }
)

module.exports = mongoose.model('UserProfile', userProfileSchema);
