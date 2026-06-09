const Tenant = require('../models/Tenant');
const Rent = require('../models/Rent');
const Deposit = require('../models/Deposit');
const Electricity = require('../models/Electricity');
const Document = require('../models/Document');
const Vehicle = require('../models/Vehicle');
const Expense = require('../models/Expense');
const Maintenance = require('../models/Maintenance');
const Visitor = require('../models/Visitor');
const Complaint = require('../models/Complaint');

const getHistory = async (ownerId, query = {}) => {
  const { type = 'all', page = 1, limit = 20 } = query;
  const skip = (Number(page) - 1) * Number(limit);
  const result = {
    tenants: [],
    rents: [],
    deposits: [],
    electricity: [],
    documents: [],
    vehicles: [],
    expenses: [],
    maintenance: [],
    visitors: [],
    complaints: []
  };

  if (type === 'all' || type === 'tenants') {
    result.tenants = await Tenant.find({ owner: ownerId, archived: true })
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate('property room');
  }

  if (type === 'all' || type === 'rents') {
    result.rents = await Rent.find({ owner: ownerId, archived: true })
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate('tenant property room');
  }

  if (type === 'all' || type === 'deposits') {
    result.deposits = await Deposit.find({ owner: ownerId, archived: true })
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate('tenant property room');
  }

  if (type === 'all' || type === 'electricity') {
    result.electricity = await Electricity.find({ owner: ownerId, archived: true })
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate('property');
  }

  if (type === 'all' || type === 'documents') {
    result.documents = await Document.find({ owner: ownerId, archived: true })
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate('tenant property room');
  }

  if (type === 'all' || type === 'vehicles') {
    result.vehicles = await Vehicle.find({ owner: ownerId, archived: true })
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate('tenant property');
  }

  if (type === 'all' || type === 'expenses') {
    result.expenses = await Expense.find({ owner: ownerId, archived: true })
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate('property room');
  }

  if (type === 'all' || type === 'maintenance') {
    result.maintenance = await Maintenance.find({ owner: ownerId, archived: true })
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate('property room tenant');
  }

  if (type === 'all' || type === 'visitors') {
    result.visitors = await Visitor.find({ owner: ownerId, archived: true })
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate('property tenant');
  }

  if (type === 'all' || type === 'complaints') {
    result.complaints = await Complaint.find({ owner: ownerId, archived: true })
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate('property tenant');
  }

  return result;
};

module.exports = { getHistory };