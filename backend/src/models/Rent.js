const mongoose = require('mongoose');

const rentSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'Owner', required: true, index: true },
    property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true, index: true },
    room: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', required: true, index: true },
    tenant: { type: mongoose.Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
    rentMonth: { type: String, required: true, index: true },
    rentAmount: { type: Number, required: true },
    paidAmount: { type: Number, default: 0 },
    remainingAmount: { type: Number, default: 0 },
    dueDate: { type: Date },
    paidDate: { type: Date },
    paymentMethod: { type: String, enum: ['cash', 'upi', 'bank_transfer', 'other'], default: 'cash' },
    transactionId: { type: String, trim: true },
    lateFee: { type: Number, default: 0 },
    remarks: { type: String, trim: true },
    status: { type: String, enum: ['pending', 'partial', 'paid'], default: 'pending' },
    archived: { type: Boolean, default: false, index: true }
  },
  { timestamps: true }
);

rentSchema.index({ owner: 1, tenant: 1, rentMonth: 1 }, { unique: true });

module.exports = mongoose.model('Rent', rentSchema);
