const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  image: {
    type: String, // URL or path to image
    required: false
  },
  category: {
    type: String,
    required: true,
    default: 'spare parts'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', productSchema);
