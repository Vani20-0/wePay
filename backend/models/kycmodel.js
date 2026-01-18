const mongoose = require('mongoose');

const KYCSchema = new mongoose.Schema(
  {
    uid: {
        type: String,
        required: true,
        ref: 'User',
        unique:true,
    },
    fullName: {
        type: String,
        required: true,
    },
    dob: {
      type: Date,
      required: true
    },
    nationality: {
        type: String,
        required: true
    },
    idType: {
        type: String,
        enum: ['PASSPORT', 'NATIONAL_ID', 'DRIVING_LICENSE'],
        required: true
    },
    idNumber: {
        type: String,
        required: true,
        unique: true
    },
    address: {
        residentialAddress: {
            type: String,
            required: true
        },
        city: {
            type: String,
            required: true
        },
        postalCode: {
            type: String,
            required: true
        },
    },
    documentImage: {
      type: String,
      required: true
    },
    selfieImage: {
      type: String, 
      required: true
    },
    status: {
      type: String,
      enum: ['PENDING', 'VERIFIED', 'REJECTED'],
      default: 'PENDING'
    },
    rejectionReason: {
      type: String,
      default: null
    },
    verifiedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('KYC', KYCSchema);
