const express = require('express');
const searchController = require('../controllers/searchController');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');

const router = express.Router();
router.use(authenticate, authorizeRoles('owner'));
router.get('/', searchController.searchAll);

module.exports = router;