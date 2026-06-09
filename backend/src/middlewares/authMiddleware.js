const jwt = require('jsonwebtoken');
const Owner = require('../models/Owner');
const Tenant = require('../models/Tenant');
const config = require('../config');
const ApiError = require('../utils/ApiError');

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new ApiError('Authorization header missing', 401);
    }
    const token = authHeader.split(' ')[1];
    const payload = jwt.verify(token, config.jwtSecret);
    const user = payload.role === 'owner'
      ? await Owner.findById(payload.sub).select('-passwordHash')
      : await Tenant.findById(payload.sub).select('-passwordHash');
    if (!user) {
      throw new ApiError('User not found', 401);
    }
    req.user = user;
    req.userType = payload.role;
    next();
  } catch (error) {
    next(new ApiError(error.message || 'Authentication failed', 401));
  }
};

const authorizeRoles = (...roles) => (req, res, next) => {
  if (!req.userType || !roles.includes(req.userType)) {
    return next(new ApiError('Forbidden', 403));
  }
  next();
};

module.exports = { authenticate, authorizeRoles };
