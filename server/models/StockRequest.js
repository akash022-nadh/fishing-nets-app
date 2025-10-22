const mongoose = require('mongoose');

const stockRequestSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  productName: {
    type: String,
    required: [true, 'Please provide product name'],
  },
  category: {
    type: String,
    required: true,
  },
  specifications: {
    type: String,
    required: [true, 'Please provide specifications'],
  },
  quantity: {
    type: Number,
    required: [true, 'Please provide quantity'],
    min: 1,
  },
  urgency: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium',
  },
  contactPhone: {
    type: String,
    required: true,
  },
  contactEmail: {
    type: String,
    required: true,
  },
  additionalNotes: String,
  status: {
    type: String,
    enum: ['pending', 'reviewing', 'available', 'unavailable', 'fulfilled'],
    default: 'pending',
  },
  adminResponse: String,
  estimatedAvailability: Date,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

stockRequestSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('StockRequest', stockRequestSchema);
