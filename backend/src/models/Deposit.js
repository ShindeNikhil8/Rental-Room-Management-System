const mongoose = require('mongoose');

const DepositSchema = new mongoose.Schema({
  owner: { type: mongoose.Types.ObjectId, ref: 'Owner', required: true },
  tenant: { type: mongoose.Types.ObjectId, ref: 'Tenant', required: true },
  property: { type: mongoose.Types.ObjectId, ref: 'Property', required: true },
  room: { type: mongoose.Types.ObjectId, ref: 'Room', required: true },
  amount: { type: Number, required: true },
  archived: { type: Boolean, default: false, index: true },
  paidDate: { type: Date, default: Date.now },
  remarks: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Deposit', DepositSchema);
