const mongoose = require('mongoose');

const refreshTokenSchema = new mongoose.Schema(
  {
    token: { type: String, required: true, unique: true, index: true },
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
    userType: { type: String, required: true, enum: ['owner', 'tenant'] },
    expiresAt: { type: Date, required: true },
    revoked: { type: Boolean, default: false },
    createdByIp: { type: String },
    revokedByIp: { type: String },
    replacedByToken: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model('RefreshToken', refreshTokenSchema);
