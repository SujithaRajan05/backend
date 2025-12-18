const mongoose = require('mongoose');

const offerSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  type: {
    type: String,
    required: true,
    enum: ['netflix', 'hotstar', 'prime', 'spotify', 'youtube', 'other']
  },
  image: {
    type: String
  },
  validityDays: {
    type: Number,
    required: true
  },
  minRechargeAmount: {
    type: Number,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Offer', offerSchema);