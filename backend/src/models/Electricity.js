const mongoose = require('mongoose');

const ElectricitySchema = new mongoose.Schema({
  owner: { type: mongoose.Types.ObjectId, ref: 'Owner', required: true },
  property: { type: mongoose.Types.ObjectId, ref: 'Property', required: true },
  month: { type: String, required: true },
  totalAmount: { type: Number, required: true },
  archived: { type: Boolean, default: false, index: true },
  splitPerTenant: { type: Boolean, default: true },
  details: { type: String },
  billUrl: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Electricity', ElectricitySchema);
