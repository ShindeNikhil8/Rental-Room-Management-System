const express = require('express');
const authController = require('../controllers/authController');
const authValidation = require('../validations/authValidation');

const router = express.Router();

router.post('/login', authValidation.validateLogin, authController.login);
router.post('/refresh', authController.refreshToken);
router.post('/logout', authController.logout);

module.exports = router;
