const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'Owner', required: true, index: true },
    property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true, index: true },
    roomNumber: { type: String, required: true, trim: true },
    floor: { type: String, trim: true },
    roomType: { type: String, enum: ['family', 'bachelor'], required: true, default: 'bachelor' },
    roomSize: { type: String, trim: true },
    defaultRent: { type: Number, default: 0 },
    currentRent: { type: Number, default: 0 },
    negotiatedRent: { type: Number, default: 0 },
    status: { type: String, enum: ['vacant', 'partially_occupied', 'fully_occupied'], default: 'vacant' },
    maximumCapacity: { type: Number, default: 1 },
    currentOccupancy: { type: Number, default: 0 },
    description: { type: String, trim: true },
    images: [{ type: String, trim: true }],
    notes: { type: String, trim: true }
  },
  { timestamps: true }
);

roomSchema.index({ property: 1, roomNumber: 1 }, { unique: true });

module.exports = mongoose.model('Room', roomSchema);
