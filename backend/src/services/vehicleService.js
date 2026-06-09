const Vehicle = require('../models/Vehicle');
const Property = require('../models/Property');
const Tenant = require('../models/Tenant');

const createVehicle = async (ownerId, data) => {
  if (data.property) {
    const property = await Property.findOne({ _id: data.property, owner: ownerId });
    if (!property) throw new Error('Property not found');
  }
  if (data.tenant) {
    const tenant = await Tenant.findOne({ _id: data.tenant, owner: ownerId });
    if (!tenant) throw new Error('Tenant not found');
  }
  return Vehicle.create({ owner: ownerId, ...data });
};

const getVehicles = async (ownerId, query = {}) => {
  const { page = 1, limit = 20, search, propertyId, tenantId, archived } = query;
  const filter = { owner: ownerId };
  if (propertyId) filter.property = propertyId;
  if (tenantId) filter.tenant = tenantId;
  if (archived === 'true') filter.archived = true;
  else if (archived === 'false' || archived === undefined) filter.archived = false;
  if (search) {
    filter.$or = [
      { vehicleNumber: { $regex: search, $options: 'i' } },
      { driverName: { $regex: search, $options: 'i' } },
      { model: { $regex: search, $options: 'i' } }
    ];
  }
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Vehicle.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).populate('tenant property'),
    Vehicle.countDocuments(filter)
  ]);
  return { items, total, page: Number(page), limit: Number(limit) };
};

const updateVehicle = async (ownerId, vehicleId, updateData) => {
  const vehicle = await Vehicle.findOneAndUpdate({ _id: vehicleId, owner: ownerId }, updateData, { new: true });
  if (!vehicle) throw new Error('Vehicle not found');
  return vehicle;
};

module.exports = { createVehicle, getVehicles, updateVehicle };
