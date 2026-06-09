const Complaint = require('../models/Complaint');

const createComplaint = async (ownerId, data) => {
  return Complaint.create({ owner: ownerId, ...data });
};

const getComplaints = async (ownerId, query = {}) => {
  const { page = 1, limit = 20, search, propertyId, tenantId, status, category, archived } = query;
  const filter = { owner: ownerId };
  if (propertyId) filter.property = propertyId;
  if (tenantId) filter.tenant = tenantId;
  if (status) filter.status = status;
  if (category) filter.category = category;
  if (archived === 'true') filter.archived = true;
  else if (archived === 'false' || archived === undefined) filter.archived = false;
  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { resolutionNotes: { $regex: search, $options: 'i' } }
    ];
  }
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Complaint.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).populate('property tenant'),
    Complaint.countDocuments(filter)
  ]);
  return { items, total, page: Number(page), limit: Number(limit) };
};

const updateComplaint = async (ownerId, complaintId, updateData) => {
  const complaint = await Complaint.findOneAndUpdate({ _id: complaintId, owner: ownerId }, updateData, { new: true });
  if (!complaint) throw new Error('Complaint not found');
  return complaint;
};

module.exports = { createComplaint, getComplaints, updateComplaint };