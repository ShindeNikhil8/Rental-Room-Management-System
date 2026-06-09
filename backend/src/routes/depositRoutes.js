const express = require('express');
const depositController = require('../controllers/depositController');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authenticate, authorizeRoles('owner'));
router.post('/', depositController.createDeposit);
router.get('/', depositController.getDeposits);
router.put('/:id', depositController.updateDeposit);

module.exports = router;
