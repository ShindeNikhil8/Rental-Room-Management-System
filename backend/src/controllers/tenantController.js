const tenantService = require('../services/tenantService');
const ApiError = require('../utils/ApiError');

const createTenant = async (req, res, next) => {
  try {
    const tenant = await tenantService.createTenant(req.user._id, req.body);
    res.status(201).json({ status: 'success', data: tenant });
  } catch (error) {
    next(new ApiError(error.message, 400));
  }
};

const getTenants = async (req, res, next) => {
  try {
    const tenants = await tenantService.getTenants(req.user._id, req.query);
    res.json({ status: 'success', data: tenants });
  } catch (error) {
    next(error);
  }
};

const getTenant = async (req, res, next) => {
  try {
    const tenant = await tenantService.getTenantById(req.user._id, req.params.id);
    if (!tenant) {
      return next(new ApiError('Tenant not found', 404));
    }
    res.json({ status: 'success', data: tenant });
  } catch (error) {
    next(error);
  }
};

const updateTenant = async (req, res, next) => {
  try {
    const tenant = await tenantService.updateTenant(req.user._id, req.params.id, req.body);
    res.json({ status: 'success', data: tenant });
  } catch (error) {
    next(new ApiError(error.message, 400));
  }
};

module.exports = { createTenant, getTenants, getTenant, updateTenant };
