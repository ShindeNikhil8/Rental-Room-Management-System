const express = require('express');
const dashboardController = require('../controllers/dashboardController');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authenticate, authorizeRoles('owner'));
router.get('/summary', dashboardController.getSummary);

module.exports = router;
