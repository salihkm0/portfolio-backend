const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true }, // URL
  tags: [{ type: String }],
  category: { type: String, enum: ['web', 'mobile', 'other'], default: 'web' },
  liveUrl: { type: String },
  githubUrl: { type: String },
  order: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
