const express = require('express');
const { getUsers, blockUser, getStats } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/users', protect, admin, getUsers);
router.put('/block/:id', protect, admin, blockUser);
router.get('/stats', protect, admin, getStats);

module.exports = router;
