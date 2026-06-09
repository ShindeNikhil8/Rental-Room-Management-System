const mongoose = require('mongoose');

const ComplaintSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Types.ObjectId, ref: 'Owner', required: true, index: true },
    property: { type: mongoose.Types.ObjectId, ref: 'Property', required: true, index: true },
    tenant: { type: mongoose.Types.ObjectId, ref: 'Tenant', index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    archived: { type: Boolean, default: false, index: true },
    category: { type: String, enum: ['service', 'cleaning', 'safety', 'other'], default: 'other' },
    status: { type: String, enum: ['open', 'in_progress', 'closed'], default: 'open' },
    resolutionNotes: { type: String, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Complaint', ComplaintSchema);
