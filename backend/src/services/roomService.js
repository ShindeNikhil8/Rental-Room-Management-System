const Room = require('../models/Room');
const Property = require('../models/Property');

const createRoom = async (ownerId, propertyId, roomData) => {
  const property = await Property.findOne({ _id: propertyId, owner: ownerId });
  if (!property) {
    throw new Error('Property not found');
  }
  return Room.create({ owner: ownerId, property: propertyId, ...roomData });
};

const getRooms = async (ownerId, query = {}) => {
  const { page = 1, limit = 20, status, roomType, search, propertyId } = query;
  const filter = { owner: ownerId };

  if (propertyId) {
    filter.property = propertyId;
  }
  if (status) {
    filter.status = status;
  }
  if (roomType) {
    filter.roomType = roomType;
  }

  if (search) {
    filter.$or = [
      { roomNumber: { $regex: search, $options: 'i' } },
      { floor: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } }
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Room.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Room.countDocuments(filter)
  ]);

  return { items, total, page: Number(page), limit: Number(limit) };
};

const getRoomById = async (ownerId, roomId) => {
  return Room.findOne({ _id: roomId, owner: ownerId });
};

const updateRoom = async (ownerId, roomId, updateData) => {
  return Room.findOneAndUpdate({ _id: roomId, owner: ownerId }, updateData, { new: true });
};

const deleteRoom = async (ownerId, roomId) => {
  return Room.findOneAndDelete({ _id: roomId, owner: ownerId });
};

module.exports = { createRoom, getRooms, getRoomById, updateRoom, deleteRoom };
