const mongoose = require('mongoose');

const VisitorSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Types.ObjectId, ref: 'Owner', required: true, index: true },
    property: { type: mongoose.Types.ObjectId, ref: 'Property', required: true, index: true },
    tenant: { type: mongoose.Types.ObjectId, ref: 'Tenant', index: true },
    name: { type: String, required: true, trim: true },
    purpose: { type: String, trim: true },
    archived: { type: Boolean, default: false, index: true },
    phoneNumber: { type: String, trim: true },
    visitDate: { type: Date, required: true },
    checkInTime: { type: String, trim: true },
    checkOutTime: { type: String, trim: true },
    status: { type: String, enum: ['pending', 'checked_out'], default: 'pending' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Visitor', VisitorSchema);
