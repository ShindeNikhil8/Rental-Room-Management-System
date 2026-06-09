const { body, validationResult } = require('express-validator');

const validateExpenseCreate = [
  body('property').trim().notEmpty().withMessage('Property is required'),
  body('amount').isFloat({ gt: 0 }).withMessage('Amount must be greater than zero'),
  body('category').optional().isIn(['utility', 'repair', 'supplies', 'other']),
  body('status').optional().isIn(['paid', 'pending']),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ status: 'fail', errors: errors.array() });
    }
    next();
  }
];

module.exports = { validateExpenseCreate };