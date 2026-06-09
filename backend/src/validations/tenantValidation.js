const { body, validationResult } = require('express-validator');

const validateTenantCreate = [
  body('fullName').trim().notEmpty().withMessage('Full name is required'),
  body('phoneNumber').trim().notEmpty().withMessage('Phone number is required'),
  body('password').trim().isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('property').trim().notEmpty().withMessage('Property is required'),
  body('room').trim().notEmpty().withMessage('Room is required'),
  body('email').optional().isEmail().withMessage('Invalid email address'),
  body('status').optional().isIn(['active', 'inactive']),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ status: 'fail', errors: errors.array() });
    }
    next();
  }
];

const validateTenantUpdate = [
  body('password').optional().isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('email').optional().isEmail().withMessage('Invalid email address'),
  body('status').optional().isIn(['active', 'inactive']),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ status: 'fail', errors: errors.array() });
    }
    next();
  }
];

module.exports = { validateTenantCreate, validateTenantUpdate };
