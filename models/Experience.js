const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
  role: { type: String, required: true },
  type: { type: String, required: true },
  description: { type: String, required: true },
  order: { type: Number, default: 0 }
});

module.exports = mongoose.model('Experience', experienceSchema);
