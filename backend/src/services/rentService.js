const Rent = require('../models/Rent');
const Tenant = require('../models/Tenant');
const Property = require('../models/Property');
const Room = require('../models/Room');

const createRent = async (ownerId, rentData) => {
  const { tenant: tenantId, property: propertyId, room: roomId, rentMonth, rentAmount, paidAmount = 0 } = rentData;

  const tenant = await Tenant.findOne({ _id: tenantId, owner: ownerId });
  if (!tenant) throw new Error('Tenant not found');

  const property = await Property.findOne({ _id: propertyId, owner: ownerId });
  if (!property) throw new Error('Property not found');

  const room = await Room.findOne({ _id: roomId, owner: ownerId, property: propertyId });
  if (!room) throw new Error('Room not found');

  const existing = await Rent.findOne({ owner: ownerId, tenant: tenantId, rentMonth });
  if (existing) throw new Error('Rent for this tenant and month already exists');

  const remainingAmount = Math.max(0, rentAmount - paidAmount);
  const status = remainingAmount === 0 ? 'paid' : paidAmount > 0 ? 'partial' : 'pending';

  const rent = await Rent.create({
    owner: ownerId,
    tenant: tenantId,
    property: propertyId,
    room: roomId,
    rentMonth,
    rentAmount,
    paidAmount,
    remainingAmount,
    status,
    dueDate: rentData.dueDate || null,
    paidDate: paidAmount ? new Date() : null,
    paymentMethod: rentData.paymentMethod || 'cash',
    transactionId: rentData.transactionId || null,
    remarks: rentData.remarks || ''
  });

  return rent;
};

const getRents = async (ownerId, query = {}) => {
  const { page = 1, limit = 20, status, tenantId, propertyId, rentMonth, search, archived } = query;
  const filter = { owner: ownerId };
  if (archived === 'true') {
    filter.archived = true;
  } else if (archived === 'false' || archived === undefined) {
    filter.archived = false;
  }
  if (status) filter.status = status;
  if (tenantId) filter.tenant = tenantId;
  if (propertyId) filter.property = propertyId;
  if (rentMonth) filter.rentMonth = rentMonth;
  if (search) filter.$or = [{ transactionId: { $regex: search, $options: 'i' } }];

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Rent.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).populate('tenant property room'),
    Rent.countDocuments(filter)
  ]);

  return { items, total, page: Number(page), limit: Number(limit) };
};

const getRentById = async (ownerId, rentId) => {
  return Rent.findOne({ _id: rentId, owner: ownerId }).populate('tenant property room');
};

const updateRent = async (ownerId, rentId, updateData) => {
  const rent = await Rent.findOne({ _id: rentId, owner: ownerId });
  if (!rent) throw new Error('Rent record not found');

  if (updateData.paidAmount !== undefined) {
    rent.paidAmount = updateData.paidAmount;
    rent.remainingAmount = Math.max(0, rent.rentAmount - rent.paidAmount + (updateData.lateFee || rent.lateFee || 0));
    rent.status = rent.remainingAmount === 0 ? 'paid' : rent.paidAmount > 0 ? 'partial' : 'pending';
    rent.paidDate = rent.paidAmount ? new Date() : null;
  }

  if (updateData.paymentMethod) rent.paymentMethod = updateData.paymentMethod;
  if (updateData.transactionId) rent.transactionId = updateData.transactionId;
  if (updateData.remarks) rent.remarks = updateData.remarks;
  if (updateData.lateFee !== undefined) rent.lateFee = updateData.lateFee;
  if (updateData.archived !== undefined) rent.archived = updateData.archived;

  await rent.save();
  return rent;
};

module.exports = { createRent, getRents, getRentById, updateRent };
