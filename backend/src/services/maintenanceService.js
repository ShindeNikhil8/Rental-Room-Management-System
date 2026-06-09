const Maintenance = require('../models/Maintenance');

const createMaintenance = async (ownerId, data) => {
  return Maintenance.create({ owner: ownerId, ...data });
};

const getMaintenances = async (ownerId, query = {}) => {
  const { page = 1, limit = 20, search, propertyId, status, priority, archived } = query;
  const filter = { owner: ownerId };
  if (propertyId) filter.property = propertyId;
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (archived === 'true') filter.archived = true;
  else if (archived === 'false' || archived === undefined) filter.archived = false;
  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { assignedTo: { $regex: search, $options: 'i' } }
    ];
  }
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Maintenance.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).populate('property room tenant'),
    Maintenance.countDocuments(filter)
  ]);
  return { items, total, page: Number(page), limit: Number(limit) };
};

const updateMaintenance = async (ownerId, maintenanceId, updateData) => {
  const maintenance = await Maintenance.findOneAndUpdate({ _id: maintenanceId, owner: ownerId }, updateData, { new: true });
  if (!maintenance) throw new Error('Maintenance record not found');
  return maintenance;
};

module.exports = { createMaintenance, getMaintenances, updateMaintenance };