const Document = require('../models/Document');
const Property = require('../models/Property');
const Tenant = require('../models/Tenant');
const Room = require('../models/Room');

const createDocument = async (ownerId, data) => {
  if (data.property) {
    const property = await Property.findOne({ _id: data.property, owner: ownerId });
    if (!property) throw new Error('Property not found');
  }
  if (data.tenant) {
    const tenant = await Tenant.findOne({ _id: data.tenant, owner: ownerId });
    if (!tenant) throw new Error('Tenant not found');
  }
  if (data.room) {
    const room = await Room.findOne({ _id: data.room, owner: ownerId });
    if (!room) throw new Error('Room not found');
  }
  return Document.create({ owner: ownerId, ...data });
};

const getDocuments = async (ownerId, query = {}) => {
  const { page = 1, limit = 20, search, type, propertyId, tenantId, archived } = query;
  const filter = { owner: ownerId };
  if (type) filter.type = type;
  if (propertyId) filter.property = propertyId;
  if (tenantId) filter.tenant = tenantId;
  if (archived === 'true') filter.archived = true;
  else if (archived === 'false' || archived === undefined) filter.archived = false;
  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { notes: { $regex: search, $options: 'i' } }
    ];
  }
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Document.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).populate('tenant property room'),
    Document.countDocuments(filter)
  ]);
  return { items, total, page: Number(page), limit: Number(limit) };
};

const updateDocument = async (ownerId, documentId, updateData) => {
  const document = await Document.findOneAndUpdate({ _id: documentId, owner: ownerId }, updateData, { new: true });
  if (!document) throw new Error('Document not found');
  return document;
};

module.exports = { createDocument, getDocuments, updateDocument };
