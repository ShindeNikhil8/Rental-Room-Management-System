const maintenanceService = require('../services/maintenanceService');

const createMaintenance = async (req, res, next) => {
  try {
    const maintenance = await maintenanceService.createMaintenance(req.user._id, req.body);
    res.status(201).json({ status: 'success', data: maintenance });
  } catch (err) {
    next(err);
  }
};

const getMaintenances = async (req, res, next) => {
  try {
    const result = await maintenanceService.getMaintenances(req.user._id, req.query);
    res.json({ status: 'success', data: result });
  } catch (err) {
    next(err);
  }
};

const updateMaintenance = async (req, res, next) => {
  try {
    const maintenance = await maintenanceService.updateMaintenance(req.user._id, req.params.id, req.body);
    res.json({ status: 'success', data: maintenance });
  } catch (err) {
    next(err);
  }
};

module.exports = { createMaintenance, getMaintenances, updateMaintenance };