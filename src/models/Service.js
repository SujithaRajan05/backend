const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    required: true,
    enum: ['mobile', 'tv', 'dth', 'electricity']
  },
  icon: {
    type: String
  },
  isActive: {
    type: Boolean,
    default: true
  },
  providers: [{
    name: String,
    logo: String,
    isActive: { type: Boolean, default: true }
  }]
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);