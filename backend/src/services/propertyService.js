const Property = require('../models/Property');
const Room = require('../models/Room');

const createProperty = async (ownerId, propertyData) => {
  return Property.create({ owner: ownerId, ...propertyData });
};

const getProperties = async (ownerId, query = {}) => {
  const { page = 1, limit = 20, status, search } = query;
  const filter = { owner: ownerId };

  if (status) {
    filter.status = status;
  }
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { alias: { $regex: search, $options: 'i' } },
      { 'address.city': { $regex: search, $options: 'i' } },
      { 'address.state': { $regex: search, $options: 'i' } }
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Property.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Property.countDocuments(filter)
  ]);

  return { items, total, page: Number(page), limit: Number(limit) };
};

const getPropertyById = async (ownerId, propertyId) => {
  return Property.findOne({ _id: propertyId, owner: ownerId });
};

const updateProperty = async (ownerId, propertyId, updateData) => {
  return Property.findOneAndUpdate({ _id: propertyId, owner: ownerId }, updateData, { new: true });
};

const deleteProperty = async (ownerId, propertyId) => {
  await Room.deleteMany({ property: propertyId, owner: ownerId });
  return Property.findOneAndDelete({ _id: propertyId, owner: ownerId });
};

module.exports = { createProperty, getProperties, getPropertyById, updateProperty, deleteProperty };
