const { body, validationResult } = require('express-validator');

const validateMaintenanceCreate = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('property').trim().notEmpty().withMessage('Property is required'),
  body('priority').optional().isIn(['low', 'medium', 'high']),
  body('status').optional().isIn(['open', 'in_progress', 'resolved']),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ status: 'fail', errors: errors.array() });
    }
    next();
  }
];

module.exports = { validateMaintenanceCreate };