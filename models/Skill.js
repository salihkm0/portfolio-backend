const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  category: { type: String, required: true },
  name: { type: String, required: true },
  iconName: { type: String, required: true }, // For matching in react-icons
  order: { type: Number, default: 0 }
});

module.exports = mongoose.model('Skill', skillSchema);
