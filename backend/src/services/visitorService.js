const Visitor = require('../models/Visitor');

const createVisitor = async (ownerId, data) => {
  return Visitor.create({ owner: ownerId, ...data });
};

const getVisitors = async (ownerId, query = {}) => {
  const { page = 1, limit = 20, search, propertyId, tenantId, status, archived } = query;
  const filter = { owner: ownerId };
  if (propertyId) filter.property = propertyId;
  if (tenantId) filter.tenant = tenantId;
  if (status) filter.status = status;
  if (archived === 'true') filter.archived = true;
  else if (archived === 'false' || archived === undefined) filter.archived = false;
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { purpose: { $regex: search, $options: 'i' } },
      { phoneNumber: { $regex: search, $options: 'i' } }
    ];
  }
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Visitor.find(filter).sort({ visitDate: -1 }).skip(skip).limit(Number(limit)).populate('property tenant'),
    Visitor.countDocuments(filter)
  ]);
  return { items, total, page: Number(page), limit: Number(limit) };
};

const updateVisitor = async (ownerId, visitorId, updateData) => {
  const visitor = await Visitor.findOneAndUpdate({ _id: visitorId, owner: ownerId }, updateData, { new: true });
  if (!visitor) throw new Error('Visitor not found');
  return visitor;
};

module.exports = { createVisitor, getVisitors, updateVisitor };