const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  iconName: { type: String, required: true }, // e.g., 'ShoppingCart' for lucide-react mapping
  order: { type: Number, default: 0 }
});

module.exports = mongoose.model('Service', serviceSchema);
