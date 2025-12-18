const mongoose = require('mongoose');

const planSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  provider: {
    type: String,
    required: true,
    enum: ['jio', 'airtel', 'vi', 'bsnl']
  },
  serviceType: {
    type: String,
    required: true,
    enum: ['mobile', 'tv', 'dth', 'electricity']
  },
  price: {
    type: Number,
    required: true
  },
  validity: {
    type: String,
    required: true
  },
  data: {
    type: String
  },
  benefits: [{
    type: String
  }],
  description: {
    type: String
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Plan', planSchema);