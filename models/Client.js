const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  project: { type: String, required: true },
  description: { type: String, required: true },
  logoText: { type: String, required: true }, // e.g. "PPM"
  order: { type: Number, default: 0 }
});

module.exports = mongoose.model('Client', clientSchema);
