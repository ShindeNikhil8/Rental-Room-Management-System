const { body, validationResult } = require('express-validator');

const validateVisitorCreate = [
  body('name').trim().notEmpty().withMessage('Visitor name is required'),
  body('property').trim().notEmpty().withMessage('Property is required'),
  body('visitDate').notEmpty().withMessage('Visit date is required').isISO8601().withMessage('Invalid visit date'),
  body('status').optional().isIn(['pending', 'checked_out']),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ status: 'fail', errors: errors.array() });
    }
    next();
  }
];

module.exports = { validateVisitorCreate };