const express = require('express');
const vehicleController = require('../controllers/vehicleController');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authenticate, authorizeRoles('owner'));
router.post('/', vehicleController.createVehicle);
router.get('/', vehicleController.getVehicles);
router.put('/:id', vehicleController.updateVehicle);

module.exports = router;
