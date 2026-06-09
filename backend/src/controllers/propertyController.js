const propertyService = require('../services/propertyService');
const ApiError = require('../utils/ApiError');

const createProperty = async (req, res, next) => {
  try {
    const property = await propertyService.createProperty(req.user._id, req.body);
    res.status(201).json({ status: 'success', data: property });
  } catch (error) {
    next(new ApiError(error.message, 400));
  }
};

const getProperties = async (req, res, next) => {
  try {
    const properties = await propertyService.getProperties(req.user._id, req.query);
    res.json({ status: 'success', data: properties });
  } catch (error) {
    next(error);
  }
};

const getProperty = async (req, res, next) => {
  try {
    const property = await propertyService.getPropertyById(req.user._id, req.params.id);
    if (!property) {
      return next(new ApiError('Property not found', 404));
    }
    res.json({ status: 'success', data: property });
  } catch (error) {
    next(error);
  }
};

const updateProperty = async (req, res, next) => {
  try {
    const property = await propertyService.updateProperty(req.user._id, req.params.id, req.body);
    if (!property) {
      return next(new ApiError('Property not found', 404));
    }
    res.json({ status: 'success', data: property });
  } catch (error) {
    next(new ApiError(error.message, 400));
  }
};

const deleteProperty = async (req, res, next) => {
  try {
    const property = await propertyService.deleteProperty(req.user._id, req.params.id);
    if (!property) {
      return next(new ApiError('Property not found', 404));
    }
    res.json({ status: 'success', message: 'Property removed' });
  } catch (error) {
    next(error);
  }
};

module.exports = { createProperty, getProperties, getProperty, updateProperty, deleteProperty };
