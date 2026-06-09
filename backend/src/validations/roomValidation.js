const { body, validationResult } = require('express-validator');

const validateRoom = [
  body('roomNumber').trim().notEmpty().withMessage('Room number is required'),
  body('roomType').isIn(['family', 'bachelor']).withMessage('Room type must be family or bachelor'),
  body('defaultRent').optional().isFloat({ min: 0 }).withMessage('Default rent must be a positive number'),
  body('currentRent').optional().isFloat({ min: 0 }).withMessage('Current rent must be a positive number'),
  body('negotiatedRent').optional().isFloat({ min: 0 }).withMessage('Negotiated rent must be a positive number'),
  body('status').optional().isIn(['vacant', 'partially_occupied', 'fully_occupied']),
  body('maximumCapacity').optional().isInt({ min: 1 }).withMessage('Maximum capacity must be at least 1'),
  body('currentOccupancy').optional().isInt({ min: 0 }).withMessage('Current occupancy must be 0 or higher'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ status: 'fail', errors: errors.array() });
    }
    next();
  }
];

module.exports = { validateRoom };
