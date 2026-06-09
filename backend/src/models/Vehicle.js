const mongoose = require('mongoose');

const VehicleSchema = new mongoose.Schema({
  owner: { type: mongoose.Types.ObjectId, ref: 'Owner', required: true },
  tenant: { type: mongoose.Types.ObjectId, ref: 'Tenant' },
  property: { type: mongoose.Types.ObjectId, ref: 'Property' },
  vehicleNumber: { type: String, required: true },
  archived: { type: Boolean, default: false, index: true },
  type: { type: String, default: 'two_wheeler' },
  driverName: { type: String },
  model: { type: String },
  notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Vehicle', VehicleSchema);
