const rentService = require('../services/rentService');
const ApiError = require('../utils/ApiError');

const createRent = async (req, res, next) => {
  try {
    const rent = await rentService.createRent(req.user._id, req.body);
    res.status(201).json({ status: 'success', data: rent });
  } catch (error) {
    next(new ApiError(error.message, 400));
  }
};

const getRents = async (req, res, next) => {
  try {
    const rents = await rentService.getRents(req.user._id, req.query);
    res.json({ status: 'success', data: rents });
  } catch (error) {
    next(error);
  }
};

const getRent = async (req, res, next) => {
  try {
    const rent = await rentService.getRentById(req.user._id, req.params.id);
    if (!rent) return next(new ApiError('Rent record not found', 404));
    res.json({ status: 'success', data: rent });
  } catch (error) {
    next(error);
  }
};

const updateRent = async (req, res, next) => {
  try {
    const rent = await rentService.updateRent(req.user._id, req.params.id, req.body);
    res.json({ status: 'success', data: rent });
  } catch (error) {
    next(new ApiError(error.message, 400));
  }
};

module.exports = { createRent, getRents, getRent, updateRent };
