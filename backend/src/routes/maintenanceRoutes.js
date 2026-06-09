const express = require('express');
const maintenanceController = require('../controllers/maintenanceController');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');
const { validateMaintenanceCreate } = require('../validations/maintenanceValidation');

const router = express.Router();
router.use(authenticate, authorizeRoles('owner'));
router.post('/', validateMaintenanceCreate, maintenanceController.createMaintenance);
router.get('/', maintenanceController.getMaintenances);
router.put('/:id', maintenanceController.updateMaintenance);

module.exports = router;