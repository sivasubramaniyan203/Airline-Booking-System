const User = require('../models/User');
const Booking = require('../models/Booking');
const Flight = require('../models/Flight');

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = async (req, res) => {
    try {
        const users = await User.find({});
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Block/Unblock user
// @route   PUT /api/admin/block/:id
// @access  Private/Admin
const blockUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (user) {
            user.isBlocked = !user.isBlocked;
            await user.save();
            res.json({ message: `User ${user.isBlocked ? 'blocked' : 'unblocked'}` });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalFlights = await Flight.countDocuments();
        const totalBookings = await Booking.countDocuments();

        const bookings = await Booking.find({});
        const totalRevenue = bookings.reduce((acc, booking) => acc + booking.totalAmount, 0);

        res.json({
            totalUsers,
            totalFlights,
            totalBookings,
            totalRevenue,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getUsers, blockUser, getStats };
