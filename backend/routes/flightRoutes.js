const express = require('express');
const {
    getFlights,
    searchFlights,
    createFlight,
    updateFlight,
    deleteFlight,
    getFlightById,
} = require('../controllers/flightController');
const { protect, staff } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/').get(getFlights).post(protect, staff, createFlight);
router.get('/search', searchFlights);
router
    .route('/:id')
    .get(getFlightById)
    .put(protect, staff, updateFlight)
    .delete(protect, staff, deleteFlight);

module.exports = router;
