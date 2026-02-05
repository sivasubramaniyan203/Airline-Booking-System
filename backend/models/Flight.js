const mongoose = require('mongoose');

const flightSchema = mongoose.Schema({
    airlineName: { type: String, required: true },
    airlineLogo: { type: String, required: true },
    flightNumber: { type: String, required: true },
    from: { type: String, required: true },
    to: { type: String, required: true },
    departureTime: { type: Date, required: true },
    arrivalTime: { type: Date, required: true },
    duration: { type: String, required: true },
    price: { type: Number, required: true },
    totalSeats: { type: Number, required: true },
    availableSeats: { type: Number, required: true },
    stops: { type: Number, default: 0 }, // 0 for non-stop
    staffId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, {
    timestamps: true,
});

const Flight = mongoose.model('Flight', flightSchema);
module.exports = Flight;
