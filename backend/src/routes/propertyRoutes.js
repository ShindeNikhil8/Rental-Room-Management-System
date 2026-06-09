const express = require('express');
const propertyController = require('../controllers/propertyController');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');
const { validateProperty } = require('../validations/propertyValidation');

const router = express.Router();

router.use(authenticate, authorizeRoles('owner'));
router.post('/', validateProperty, propertyController.createProperty);
router.get('/', propertyController.getProperties);
router.get('/:id', propertyController.getProperty);
router.put('/:id', validateProperty, propertyController.updateProperty);
router.delete('/:id', propertyController.deleteProperty);

module.exports = router;
