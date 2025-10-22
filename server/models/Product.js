const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a product name'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
  },
  category: {
    type: String,
    required: [true, 'Please provide a category'],
    enum: ['fishing-net', 'accessories', 'ropes', 'floats', 'weights', 'repair-kits', 'other'],
  },
  type: {
    type: String,
    required: true,
  },
  size: {
    length: Number,
    width: Number,
    meshSize: Number,
    unit: {
      type: String,
      default: 'meters',
    },
  },
  material: {
    type: String,
    required: [true, 'Please provide material information'],
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
    min: 0,
  },
  stock: {
    type: Number,
    required: [true, 'Please provide stock quantity'],
    min: 0,
    default: 0,
  },
  images: [{
    type: String,
  }],
  specifications: {
    type: Map,
    of: String,
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update the updatedAt timestamp before saving
productSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Automatically set isAvailable based on stock
productSchema.pre('save', function(next) {
  this.isAvailable = this.stock > 0;
  next();
});

module.exports = mongoose.model('Product', productSchema);
