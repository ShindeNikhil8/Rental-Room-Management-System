const mongoose = require('mongoose');

const MaintenanceSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Types.ObjectId, ref: 'Owner', required: true, index: true },
    property: { type: mongoose.Types.ObjectId, ref: 'Property', required: true, index: true },
    room: { type: mongoose.Types.ObjectId, ref: 'Room', index: true },
    tenant: { type: mongoose.Types.ObjectId, ref: 'Tenant', index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    archived: { type: Boolean, default: false, index: true },
    priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    status: { type: String, enum: ['open', 'in_progress', 'resolved'], default: 'open' },
    assignedTo: { type: String, trim: true },
    reportedDate: { type: Date, default: Date.now },
    resolvedDate: { type: Date }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Maintenance', MaintenanceSchema);
