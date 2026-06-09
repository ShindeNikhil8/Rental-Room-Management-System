const electricityService = require('../services/electricityService');

const createElectricity = async (req, res, next) => {
  try {
    const bill = await electricityService.createElectricity(req.user.id, req.body);
    res.status(201).json({ item: bill });
  } catch (err) {
    next(err);
  }
};

const getElectricities = async (req, res, next) => {
  try {
    const result = await electricityService.getElectricities(req.user.id, req.query);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

const updateElectricity = async (req, res, next) => {
  try {
    const bill = await electricityService.updateElectricity(req.user.id, req.params.id, req.body);
    res.json({ item: bill });
  } catch (err) {
    next(err);
  }
};

module.exports = { createElectricity, getElectricities, updateElectricity };
