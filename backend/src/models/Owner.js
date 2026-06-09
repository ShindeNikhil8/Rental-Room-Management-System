const mongoose = require('mongoose');

const ownerSchema = new mongoose.Schema(
  {
    phoneNumber: { type: String, required: true, unique: true, trim: true, index: true },
    passwordHash: { type: String, required: true, select: false },
    name: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    role: { type: String, default: 'owner', enum: ['owner'] },
    status: { type: String, default: 'active', enum: ['active', 'inactive'] },
    lastLoginAt: { type: Date }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Owner', ownerSchema);
