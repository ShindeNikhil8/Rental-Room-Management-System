const Property = require('../models/Property');
const Room = require('../models/Room');
const Tenant = require('../models/Tenant');

const getDashboardSummary = async (ownerId) => {
  const [
    totalProperties,
    totalRooms,
    occupiedRooms,
    vacantRooms,
    partiallyOccupiedRooms,
    totalTenants,
    activeTenants,
    inactiveTenants,
    recentProperties,
    recentTenants
  ] = await Promise.all([
    Property.countDocuments({ owner: ownerId }),
    Room.countDocuments({ owner: ownerId }),
    Room.countDocuments({ owner: ownerId, status: { $in: ['partially_occupied', 'fully_occupied'] } }),
    Room.countDocuments({ owner: ownerId, status: 'vacant' }),
    Room.countDocuments({ owner: ownerId, status: 'partially_occupied' }),
    Tenant.countDocuments({ owner: ownerId }),
    Tenant.countDocuments({ owner: ownerId, status: 'active' }),
    Tenant.countDocuments({ owner: ownerId, status: 'inactive' }),
    Property.find({ owner: ownerId }).sort({ createdAt: -1 }).limit(3),
    Tenant.find({ owner: ownerId }).sort({ createdAt: -1 }).limit(5)
  ]);

  return {
    totalProperties,
    totalRooms,
    occupiedRooms,
    vacantRooms,
    partiallyOccupiedRooms,
    totalTenants,
    activeTenants,
    inactiveTenants,
    monthlyIncome: 0,
    pendingRent: 0,
    recentProperties,
    recentTenants
  };
};

module.exports = { getDashboardSummary };
