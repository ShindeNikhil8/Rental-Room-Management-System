const Property = require('../models/Property');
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

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const createRegex = (query) => new RegExp(escapeRegex(query), 'i');

const searchAll = async (ownerId, query = {}) => {
  const { q = '', type = 'all' } = query;
  const searchText = String(q || '').trim();
  const regex = createRegex(searchText || '');

  const buildQuery = (fields) => {
    const queryObject = { owner: ownerId };
    if (searchText) {
      queryObject.$or = fields.map((field) => ({ [field]: regex }));
    }
    return queryObject;
  };

  const results = {
    properties: [],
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

  const propertyQuery = buildQuery(['name', 'alias', 'address.street', 'address.city', 'address.state']);
  const tenantQuery = buildQuery(['fullName', 'phoneNumber', 'email', 'occupation', 'company']);
  const rentQuery = buildQuery(['transactionId', 'rentMonth']);
  const depositQuery = buildQuery(['remarks', 'transactionId']);
  const electricityQuery = buildQuery(['details', 'billUrl', 'month']);
  const documentQuery = buildQuery(['title', 'notes', 'type']);
  const vehicleQuery = buildQuery(['vehicleNumber', 'driverName', 'model']);
  const expenseQuery = buildQuery(['vendor', 'notes', 'category', 'status']);
  const maintenanceQuery = buildQuery(['title', 'description', 'assignedTo', 'status', 'priority']);
  const visitorQuery = buildQuery(['name', 'purpose', 'phoneNumber', 'status']);
  const complaintQuery = buildQuery(['title', 'description', 'category', 'status', 'resolutionNotes']);

  const fetchProperties = async () => Property.find(propertyQuery).sort({ createdAt: -1 }).limit(20);
  const fetchTenants = async () => Tenant.find(tenantQuery).sort({ createdAt: -1 }).limit(20).populate('property room');
  const fetchRents = async () => {
    let rents = await Rent.find(rentQuery).sort({ createdAt: -1 }).limit(20).populate('tenant property room');
    if (searchText) {
      rents = rents.filter((rent) => {
        const relatedValues = [rent.tenant?.fullName, rent.property?.name, rent.room?.roomNumber].join(' ');
        return regex.test(relatedValues);
      });
    }
    return rents;
  };
  const fetchDeposits = async () => {
    let deposits = await Deposit.find(depositQuery).sort({ createdAt: -1 }).limit(20).populate('tenant property room');
    if (searchText) {
      deposits = deposits.filter((deposit) => {
        const relatedValues = [deposit.tenant?.fullName, deposit.property?.name, deposit.room?.roomNumber].join(' ');
        return regex.test(relatedValues);
      });
    }
    return deposits;
  };
  const fetchElectricity = async () => Electricity.find(electricityQuery).sort({ createdAt: -1 }).limit(20).populate('property');
  const fetchDocuments = async () => {
    let documents = await Document.find(documentQuery).sort({ createdAt: -1 }).limit(20).populate('tenant property room');
    if (searchText) {
      documents = documents.filter((document) => {
        const relatedValues = [document.tenant?.fullName, document.property?.name, document.room?.roomNumber].join(' ');
        return regex.test(relatedValues);
      });
    }
    return documents;
  };
  const fetchVehicles = async () => {
    let vehicles = await Vehicle.find(vehicleQuery).sort({ createdAt: -1 }).limit(20).populate('tenant property');
    if (searchText) {
      vehicles = vehicles.filter((vehicle) => {
        const relatedValues = [vehicle.tenant?.fullName, vehicle.property?.name].join(' ');
        return regex.test(relatedValues);
      });
    }
    return vehicles;
  };

  const fetchExpenses = async () => {
    let expenses = await Expense.find(expenseQuery).sort({ createdAt: -1 }).limit(20).populate('property room');
    if (searchText) {
      expenses = expenses.filter((expense) => {
        const relatedValues = [expense.property?.name, expense.room?.roomNumber].join(' ');
        return regex.test(relatedValues);
      });
    }
    return expenses;
  };

  const fetchMaintenance = async () => {
    let maintenance = await Maintenance.find(maintenanceQuery).sort({ createdAt: -1 }).limit(20).populate('property room tenant');
    if (searchText) {
      maintenance = maintenance.filter((item) => {
        const relatedValues = [item.property?.name, item.room?.roomNumber, item.tenant?.fullName].join(' ');
        return regex.test(relatedValues);
      });
    }
    return maintenance;
  };

  const fetchVisitors = async () => {
    let visitors = await Visitor.find(visitorQuery).sort({ createdAt: -1 }).limit(20).populate('property tenant');
    if (searchText) {
      visitors = visitors.filter((item) => {
        const relatedValues = [item.property?.name, item.tenant?.fullName].join(' ');
        return regex.test(relatedValues);
      });
    }
    return visitors;
  };

  const fetchComplaints = async () => {
    let complaints = await Complaint.find(complaintQuery).sort({ createdAt: -1 }).limit(20).populate('property tenant');
    if (searchText) {
      complaints = complaints.filter((item) => {
        const relatedValues = [item.property?.name, item.tenant?.fullName].join(' ');
        return regex.test(relatedValues);
      });
    }
    return complaints;
  };

  const tasks = [];
  if (type === 'all' || type === 'properties') tasks.push(fetchProperties().then((items) => (results.properties = items)));
  if (type === 'all' || type === 'tenants') tasks.push(fetchTenants().then((items) => (results.tenants = items)));
  if (type === 'all' || type === 'rents') tasks.push(fetchRents().then((items) => (results.rents = items)));
  if (type === 'all' || type === 'deposits') tasks.push(fetchDeposits().then((items) => (results.deposits = items)));
  if (type === 'all' || type === 'electricity') tasks.push(fetchElectricity().then((items) => (results.electricity = items)));
  if (type === 'all' || type === 'documents') tasks.push(fetchDocuments().then((items) => (results.documents = items)));
  if (type === 'all' || type === 'vehicles') tasks.push(fetchVehicles().then((items) => (results.vehicles = items)));
  if (type === 'all' || type === 'expenses') tasks.push(fetchExpenses().then((items) => (results.expenses = items)));
  if (type === 'all' || type === 'maintenance') tasks.push(fetchMaintenance().then((items) => (results.maintenance = items)));
  if (type === 'all' || type === 'visitors') tasks.push(fetchVisitors().then((items) => (results.visitors = items)));
  if (type === 'all' || type === 'complaints') tasks.push(fetchComplaints().then((items) => (results.complaints = items)));

  await Promise.all(tasks);
  return results;
};

module.exports = { searchAll };