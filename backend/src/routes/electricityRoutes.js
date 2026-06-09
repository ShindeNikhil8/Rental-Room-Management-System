const express = require('express');
const electricityController = require('../controllers/electricityController');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authenticate, authorizeRoles('owner'));
router.post('/', electricityController.createElectricity);
router.get('/', electricityController.getElectricities);
router.put('/:id', electricityController.updateElectricity);

module.exports = router;
