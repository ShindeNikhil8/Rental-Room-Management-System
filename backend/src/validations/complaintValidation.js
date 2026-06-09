const { body, validationResult } = require('express-validator');

const validateComplaintCreate = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('property').trim().notEmpty().withMessage('Property is required'),
  body('category').optional().isIn(['service', 'cleaning', 'safety', 'other']),
  body('status').optional().isIn(['open', 'in_progress', 'closed']),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ status: 'fail', errors: errors.array() });
    }
    next();
  }
];

module.exports = { validateComplaintCreate };