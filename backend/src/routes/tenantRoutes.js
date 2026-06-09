const express = require('express');
const tenantController = require('../controllers/tenantController');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');
const { validateTenantCreate, validateTenantUpdate } = require('../validations/tenantValidation');

const router = express.Router();

router.use(authenticate, authorizeRoles('owner'));
router.post('/', validateTenantCreate, tenantController.createTenant);
router.get('/', tenantController.getTenants);
router.get('/:id', tenantController.getTenant);
router.put('/:id', validateTenantUpdate, tenantController.updateTenant);

module.exports = router;
