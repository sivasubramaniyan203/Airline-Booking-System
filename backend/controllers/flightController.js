const Flight = require('../models/Flight');

// @desc    Get all flights
// @route   GET /api/flights
// @access  Public
const getFlights = async (req, res) => {
    try {
        const flights = await Flight.find({});
        res.json(flights);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Search flights
// @route   GET /api/flights/search
// @access  Public
const searchFlights = async (req, res) => {
    const { from, to, date } = req.query;
    console.log('Search Params:', { from, to, date, typeFrom: typeof from, typeTo: typeof to });
    try {
        const query = {};
        if (from && typeof from === 'string' && from.trim() !== '') {
            query.from = { $regex: from.trim(), $options: 'i' };
        }
        if (to && typeof to === 'string' && to.trim() !== '') {
            query.to = { $regex: to.trim(), $options: 'i' };
        }

        // Try with date filter first
        let flights = [];
        if (date) {
            const searchDate = new Date(date);
            const nextDate = new Date(date);
            nextDate.setDate(nextDate.getDate() + 1);
            const queryWithDate = { ...query, departureTime: { $gte: searchDate, $lt: nextDate } };
            flights = await Flight.find(queryWithDate);

            // If no flights found with date, search without date filter
            if (flights.length === 0) {
                console.log('No flights found with date filter, searching without date...');
                flights = await Flight.find(query);
            }
        } else {
            flights = await Flight.find(query);
        }

        console.log(`Found ${flights.length} flights`);
        res.json(flights);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get flight by ID
// @route   GET /api/flights/:id
// @access  Public
const getFlightById = async (req, res) => {
    try {
        const flight = await Flight.findById(req.params.id);
        if (flight) {
            res.json(flight);
        } else {
            res.status(404).json({ message: 'Flight not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a flight
// @route   POST /api/flights
// @access  Private/Staff/Admin
const createFlight = async (req, res) => {
    const {
        airlineName,
        airlineLogo,
        flightNumber,
        from,
        to,
        departureTime,
        arrivalTime,
        duration,
        price,
        totalSeats,
        stops,
    } = req.body;

    try {
        const flight = new Flight({
            airlineName,
            airlineLogo,
            flightNumber,
            from,
            to,
            departureTime,
            arrivalTime,
            duration,
            price,
            totalSeats,
            availableSeats: totalSeats,
            stops,
            staffId: req.user._id,
        });

        const createdFlight = await flight.save();
        res.status(201).json(createdFlight);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a flight
// @route   PUT /api/flights/:id
// @access  Private/Staff/Admin
const updateFlight = async (req, res) => {
    try {
        const flight = await Flight.findById(req.params.id);

        if (flight) {
            // Check if user is owner or admin
            if (flight.staffId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
                return res.status(401).json({ message: 'Not authorized' });
            }

            flight.airlineName = req.body.airlineName || flight.airlineName;
            flight.airlineLogo = req.body.airlineLogo || flight.airlineLogo;
            flight.flightNumber = req.body.flightNumber || flight.flightNumber;
            flight.from = req.body.from || flight.from;
            flight.to = req.body.to || flight.to;
            flight.departureTime = req.body.departureTime || flight.departureTime;
            flight.arrivalTime = req.body.arrivalTime || flight.arrivalTime;
            flight.duration = req.body.duration || flight.duration;
            flight.price = req.body.price || flight.price;
            flight.totalSeats = req.body.totalSeats || flight.totalSeats;
            flight.stops = req.body.stops || flight.stops;

            const updatedFlight = await flight.save();
            res.json(updatedFlight);
        } else {
            res.status(404).json({ message: 'Flight not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a flight
// @route   DELETE /api/flights/:id
// @access  Private/Staff/Admin
const deleteFlight = async (req, res) => {
    try {
        const flight = await Flight.findById(req.params.id);

        if (flight) {
            // Check if user is owner or admin
            if (flight.staffId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
                return res.status(401).json({ message: 'Not authorized' });
            }
            await flight.deleteOne();
            res.json({ message: 'Flight removed' });
        } else {
            res.status(404).json({ message: 'Flight not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getFlights,
    searchFlights,
    getFlightById,
    createFlight,
    updateFlight,
    deleteFlight,
};
