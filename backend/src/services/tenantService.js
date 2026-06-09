const bcrypt = require('bcryptjs');
const Tenant = require('../models/Tenant');
const Property = require('../models/Property');
const Room = require('../models/Room');

const createTenant = async (ownerId, tenantData) => {
  const property = await Property.findOne({ _id: tenantData.property, owner: ownerId });
  if (!property) {
    throw new Error('Property not found');
  }
  const room = await Room.findOne({ _id: tenantData.room, owner: ownerId, property: property._id });
  if (!room) {
    throw new Error('Room not found');
  }
  const passwordHash = await bcrypt.hash(tenantData.password, 10);
  const tenant = await Tenant.create({
    owner: ownerId,
    property: property._id,
    room: room._id,
    ...tenantData,
    passwordHash,
    status: 'active'
  });

  room.currentOccupancy = Math.min(room.maximumCapacity, room.currentOccupancy + 1);
  room.status = room.currentOccupancy >= room.maximumCapacity ? 'fully_occupied' : 'partially_occupied';
  await room.save();

  return tenant;
};

const getTenants = async (ownerId, query = {}) => {
  const { page = 1, limit = 20, status, search, propertyId, roomId, archived } = query;
  const filter = { owner: ownerId };

  if (archived === 'true') {
    filter.archived = true;
  } else if (archived === 'false' || archived === undefined) {
    filter.archived = false;
  }
  if (status) {
    filter.status = status;
  }
  if (propertyId) {
    filter.property = propertyId;
  }
  if (roomId) {
    filter.room = roomId;
  }
  if (search) {
    filter.$or = [
      { fullName: { $regex: search, $options: 'i' } },
      { phoneNumber: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } }
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Tenant.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).populate('property room'),
    Tenant.countDocuments(filter)
  ]);

  return { items, total, page: Number(page), limit: Number(limit) };
};

const getTenantById = async (ownerId, tenantId) => {
  return Tenant.findOne({ _id: tenantId, owner: ownerId }).populate('property room');
};

const updateTenant = async (ownerId, tenantId, updateData) => {
  const tenant = await Tenant.findOne({ _id: tenantId, owner: ownerId });
  if (!tenant) {
    throw new Error('Tenant not found');
  }

  if (updateData.password) {
    updateData.passwordHash = await bcrypt.hash(updateData.password, 10);
    delete updateData.password;
  }

  if (updateData.property && updateData.property.toString() !== tenant.property.toString()) {
    const property = await Property.findOne({ _id: updateData.property, owner: ownerId });
    if (!property) {
      throw new Error('Property not found');
    }
    tenant.property = property._id;
  }

  if (updateData.room && updateData.room.toString() !== tenant.room.toString()) {
    const room = await Room.findOne({ _id: updateData.room, owner: ownerId, property: tenant.property });
    if (!room) {
      throw new Error('Room not found');
    }
    const previousRoom = await Room.findById(tenant.room);
    if (previousRoom) {
      previousRoom.currentOccupancy = Math.max(0, previousRoom.currentOccupancy - 1);
      previousRoom.status = previousRoom.currentOccupancy === 0 ? 'vacant' : previousRoom.currentOccupancy >= previousRoom.maximumCapacity ? 'fully_occupied' : 'partially_occupied';
      await previousRoom.save();
    }
    room.currentOccupancy = Math.min(room.maximumCapacity, room.currentOccupancy + 1);
    room.status = room.currentOccupancy >= room.maximumCapacity ? 'fully_occupied' : 'partially_occupied';
    await room.save();
    tenant.room = room._id;
  }

  if (updateData.status === 'inactive' && tenant.status === 'active') {
    const room = await Room.findById(tenant.room);
    if (room) {
      room.currentOccupancy = Math.max(0, room.currentOccupancy - 1);
      room.status = room.currentOccupancy === 0 ? 'vacant' : room.currentOccupancy >= room.maximumCapacity ? 'fully_occupied' : 'partially_occupied';
      await room.save();
    }
  }

  if (updateData.archived !== undefined) {
    tenant.archived = updateData.archived;
  }
  Object.assign(tenant, updateData);
  await tenant.save();
  return tenant;
};

module.exports = { createTenant, getTenants, getTenantById, updateTenant };
