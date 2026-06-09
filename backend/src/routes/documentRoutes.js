const express = require('express');
const documentController = require('../controllers/documentController');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authenticate, authorizeRoles('owner'));
router.post('/', documentController.createDocument);
router.get('/', documentController.getDocuments);
router.put('/:id', documentController.updateDocument);

module.exports = router;
