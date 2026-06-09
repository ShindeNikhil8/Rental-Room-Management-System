const express = require('express');
const historyController = require('../controllers/historyController');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');

const router = express.Router();
router.use(authenticate, authorizeRoles('owner'));
router.get('/', historyController.getHistory);

module.exports = router;