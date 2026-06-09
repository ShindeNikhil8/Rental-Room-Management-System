const mongoose = require('mongoose');

const tenantSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'Owner', required: true, index: true },
    property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true, index: true },
    room: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', required: true, index: true },
    fullName: { type: String, required: true, trim: true, index: true },
    phoneNumber: { type: String, required: true, trim: true, unique: true, index: true },
    passwordHash: { type: String, required: true, select: false },
    gender: { type: String, trim: true, enum: ['male', 'female', 'other'] },
    age: { type: Number },
    occupation: { type: String, trim: true },
    company: { type: String, trim: true },
    officeAddress: { type: String, trim: true },
    permanentAddress: { type: String, trim: true },
    currentAddress: { type: String, trim: true },
    email: { type: String, trim: true, lowercase: true },
    bloodGroup: { type: String, trim: true },
    emergencyContact: { type: String, trim: true },
    emergencyContactName: { type: String, trim: true },
    emergencyContactRelation: { type: String, trim: true },
    joiningDate: { type: Date },
    leavingDate: { type: Date },
    expectedLeavingDate: { type: Date },
    noticeGiven: { type: Boolean, default: false },
    notes: { type: String, trim: true },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
    archived: { type: Boolean, default: false, index: true },
    role: { type: String, enum: ['tenant'], default: 'tenant' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Tenant', tenantSchema);
