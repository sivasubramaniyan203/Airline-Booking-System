const Booking = require('../models/Booking');
const Flight = require('../models/Flight');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
    const { flightId, passengers, totalAmount } = req.body;

    try {
        const flight = await Flight.findById(flightId);

        if (!flight) {
            return res.status(404).json({ message: 'Flight not found' });
        }

        if (flight.availableSeats < passengers.length) {
            return res.status(400).json({ message: 'Not enough seats available' });
        }

        const booking = new Booking({
            userId: req.user._id,
            flightId,
            passengers,
            totalAmount,
            paymentStatus: 'Paid', // Assuming payment is successful for now
            bookingStatus: 'Confirmed',
        });

        const createdBooking = await booking.save();

        // Update available seats
        flight.availableSeats = flight.availableSeats - passengers.length;
        await flight.save();

        res.status(201).json(createdBooking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get logged in user bookings
// @route   GET /api/bookings/mybookings
// @access  Private
const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ userId: req.user._id }).populate('flightId');
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Private
const getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id).populate('flightId').populate('userId', 'name email');

        if (booking) {
            // Verify user owns the booking or is admin/staff
            if (booking.userId._id.toString() !== req.user._id.toString() && req.user.role === 'user') {
                return res.status(401).json({ message: 'Not authorized' });
            }
            res.json(booking);
        } else {
            res.status(404).json({ message: 'Booking not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
const cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (booking) {
            if (booking.userId.toString() !== req.user._id.toString() && req.user.role === 'user') {
                return res.status(401).json({ message: 'Not authorized' });
            }

            // If already cancelled
            if (booking.bookingStatus === 'Cancelled') {
                return res.status(400).json({ message: 'Booking already cancelled' });
            }

            booking.bookingStatus = 'Cancelled';
            await booking.save();

            // Restore seats
            const flight = await Flight.findById(booking.flightId);
            if (flight) {
                flight.availableSeats = flight.availableSeats + booking.passengers.length;
                await flight.save();
            }

            res.json({ message: 'Booking cancelled' });
        } else {
            res.status(404).json({ message: 'Booking not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createBooking, getMyBookings, getBookingById, cancelBooking };
