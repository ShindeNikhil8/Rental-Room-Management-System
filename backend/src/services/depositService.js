const Deposit = require('../models/Deposit');
const Tenant = require('../models/Tenant');
const Property = require('../models/Property');
const Room = require('../models/Room');

const createDeposit = async (ownerId, data) => {
  const tenant = await Tenant.findOne({ _id: data.tenant, owner: ownerId });
  if (!tenant) throw new Error('Tenant not found');
  const property = await Property.findOne({ _id: data.property, owner: ownerId });
  if (!property) throw new Error('Property not found');
  const room = await Room.findOne({ _id: data.room, owner: ownerId, property: property._id });
  if (!room) throw new Error('Room not found');

  const deposit = await Deposit.create({ owner: ownerId, ...data });
  return deposit;
};

const getDeposits = async (ownerId, query = {}) => {
  const { page = 1, limit = 20, search, propertyId, tenantId, archived } = query;
  const filter = { owner: ownerId };
  if (propertyId) filter.property = propertyId;
  if (tenantId) filter.tenant = tenantId;
  if (archived === 'true') filter.archived = true;
  else if (archived === 'false' || archived === undefined) filter.archived = false;
  if (search) {
    filter.$or = [
      { remarks: { $regex: search, $options: 'i' } },
      { transactionId: { $regex: search, $options: 'i' } }
    ];
  }
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Deposit.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).populate('tenant property room'),
    Deposit.countDocuments(filter)
  ]);
  return { items, total, page: Number(page), limit: Number(limit) };
};

const updateDeposit = async (ownerId, depositId, updateData) => {
  const deposit = await Deposit.findOneAndUpdate({ _id: depositId, owner: ownerId }, updateData, { new: true });
  if (!deposit) throw new Error('Deposit not found');
  return deposit;
};

module.exports = { createDeposit, getDeposits, updateDeposit };
