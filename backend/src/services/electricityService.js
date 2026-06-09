const Electricity = require('../models/Electricity');
const Property = require('../models/Property');

const createElectricity = async (ownerId, data) => {
  const property = await Property.findOne({ _id: data.property, owner: ownerId });
  if (!property) throw new Error('Property not found');
  const bill = await Electricity.create({ owner: ownerId, ...data });
  return bill;
};

const getElectricities = async (ownerId, query = {}) => {
  const { page = 1, limit = 20, search, propertyId, month, archived } = query;
  const filter = { owner: ownerId };
  if (propertyId) filter.property = propertyId;
  if (month) filter.month = month;
  if (archived === 'true') filter.archived = true;
  else if (archived === 'false' || archived === undefined) filter.archived = false;
  if (search) {
    filter.$or = [
      { details: { $regex: search, $options: 'i' } },
      { billUrl: { $regex: search, $options: 'i' } }
    ];
  }
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Electricity.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).populate('property'),
    Electricity.countDocuments(filter)
  ]);
  return { items, total, page: Number(page), limit: Number(limit) };
};

const updateElectricity = async (ownerId, electricityId, updateData) => {
  const bill = await Electricity.findOneAndUpdate({ _id: electricityId, owner: ownerId }, updateData, { new: true });
  if (!bill) throw new Error('Electricity record not found');
  return bill;
};

module.exports = { createElectricity, getElectricities, updateElectricity };
