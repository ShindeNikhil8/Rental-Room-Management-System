const { body, validationResult } = require('express-validator');

const validateCreateRent = [
  body('tenant').trim().notEmpty().withMessage('Tenant is required'),
  body('property').trim().notEmpty().withMessage('Property is required'),
  body('room').trim().notEmpty().withMessage('Room is required'),
  body('rentMonth').trim().notEmpty().withMessage('Rent month is required'),
  body('rentAmount').isFloat({ gt: 0 }).withMessage('Rent amount must be positive'),
  body('paidAmount').optional().isFloat({ min: 0 }),
  body('paymentMethod').optional().isIn(['cash', 'upi', 'bank_transfer', 'other']),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ status: 'fail', errors: errors.array() });
    next();
  }
];

const validateUpdateRent = [
  body('paidAmount').optional().isFloat({ min: 0 }),
  body('lateFee').optional().isFloat({ min: 0 }),
  body('paymentMethod').optional().isIn(['cash', 'upi', 'bank_transfer', 'other']),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ status: 'fail', errors: errors.array() });
    next();
  }
];

module.exports = { validateCreateRent, validateUpdateRent };
