const mongoose = require('mongoose');

const DocumentSchema = new mongoose.Schema({
  owner: { type: mongoose.Types.ObjectId, ref: 'Owner', required: true },
  tenant: { type: mongoose.Types.ObjectId, ref: 'Tenant' },
  property: { type: mongoose.Types.ObjectId, ref: 'Property' },
  room: { type: mongoose.Types.ObjectId, ref: 'Room' },
  title: { type: String, required: true },
  archived: { type: Boolean, default: false, index: true },
  type: { type: String, default: 'general' },
  fileUrl: { type: String, required: true },
  notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Document', DocumentSchema);
