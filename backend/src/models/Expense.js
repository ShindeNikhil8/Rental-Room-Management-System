const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Types.ObjectId, ref: 'Owner', required: true, index: true },
    property: { type: mongoose.Types.ObjectId, ref: 'Property', required: true, index: true },
    room: { type: mongoose.Types.ObjectId, ref: 'Room', index: true },
    category: { type: String, enum: ['utility', 'repair', 'supplies', 'other'], default: 'other' },
    archived: { type: Boolean, default: false, index: true },
    amount: { type: Number, required: true },
    paidDate: { type: Date, default: Date.now },
    vendor: { type: String, trim: true },
    status: { type: String, enum: ['paid', 'pending'], default: 'paid' },
    notes: { type: String, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Expense', ExpenseSchema);
