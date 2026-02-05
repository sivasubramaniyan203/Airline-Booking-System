const mongoose = require('mongoose');

const bookingSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    flightId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Flight',
        required: true,
    },
    passengers: [
        {
            name: { type: String, required: true },
            age: { type: Number, required: true },
            gender: { type: String, required: true },
        },
    ],
    // Optional: store seat info if we implement seat selection
    seatNumbers: [String],
    totalAmount: {
        type: Number,
        required: true,
    },
    paymentStatus: {
        type: String,
        default: 'Pending', // Pending, Paid, Failed
    },
    bookingStatus: {
        type: String,
        default: 'Confirmed', // Confirmed, Cancelled
    },
}, {
    timestamps: true,
});

const Booking = mongoose.model('Booking', bookingSchema);
module.exports = Booking;
