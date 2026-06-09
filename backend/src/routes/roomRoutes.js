const express = require('express');
const roomController = require('../controllers/roomController');
const { authenticate, authorizeRoles } = require('../middlewares/authMiddleware');
const { validateRoom } = require('../validations/roomValidation');

const router = express.Router({ mergeParams: true });

router.use(authenticate, authorizeRoles('owner'));
router.post('/', validateRoom, roomController.createRoom);
router.get('/', roomController.getRooms);
router.get('/:id', roomController.getRoom);
router.put('/:id', validateRoom, roomController.updateRoom);
router.delete('/:id', roomController.deleteRoom);

module.exports = router;
