const express = require('express');
const rentController = require('../controllers/rentController');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');
const { validateCreateRent, validateUpdateRent } = require('../validations/rentValidation');

const router = express.Router();

router.use(authenticate, authorizeRoles('owner'));
router.post('/', validateCreateRent, rentController.createRent);
router.get('/', rentController.getRents);
router.get('/:id', rentController.getRent);
router.put('/:id', validateUpdateRent, rentController.updateRent);

module.exports = router;
