const { body, validationResult } = require('express-validator');

const validateProperty = [
  body('name').trim().notEmpty().withMessage('Property name is required'),
  body('alias').optional().trim(),
  body('address.city').optional().trim(),
  body('address.state').optional().trim(),
  body('address.street').optional().trim(),
  body('address.postalCode').optional().trim(),
  body('propertyType').optional().isString(),
  body('totalRooms').optional().isInt({ min: 0 }).withMessage('Total rooms must be a positive number'),
  body('status').optional().isIn(['active', 'inactive']),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ status: 'fail', errors: errors.array() });
    }
    next();
  }
];

module.exports = { validateProperty };
