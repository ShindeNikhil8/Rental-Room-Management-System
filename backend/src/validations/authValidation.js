const { body, validationResult } = require('express-validator');

const validateLogin = [
  body('phoneNumber').trim().notEmpty().withMessage('Phone number is required'),
  body('password').notEmpty().withMessage('Password is required'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ status: 'fail', errors: errors.array() });
    }
    next();
  }
];

module.exports = { validateLogin };
