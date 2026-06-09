const vehicleService = require('../services/vehicleService');

const createVehicle = async (req, res, next) => {
  try {
    const vehicle = await vehicleService.createVehicle(req.user.id, req.body);
    res.status(201).json({ item: vehicle });
  } catch (err) {
    next(err);
  }
};

const getVehicles = async (req, res, next) => {
  try {
    const result = await vehicleService.getVehicles(req.user.id, req.query);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

const updateVehicle = async (req, res, next) => {
  try {
    const vehicle = await vehicleService.updateVehicle(req.user.id, req.params.id, req.body);
    res.json({ item: vehicle });
  } catch (err) {
    next(err);
  }
};

module.exports = { createVehicle, getVehicles, updateVehicle };
