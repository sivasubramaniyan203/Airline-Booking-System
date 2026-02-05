const mongoose = require('mongoose');
const dotenv = require('dotenv');
const users = require('./data/users');
const flights = require('./data/flights');
const User = require('./models/User');
const Flight = require('./models/Flight');
const Booking = require('./models/Booking');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const importData = async () => {
    try {
        await Booking.deleteMany();
        await Flight.deleteMany();
        await User.deleteMany();

        const createdUsers = await User.insertMany(users);

        const adminUser = createdUsers[0]._id;
        const staffUser = createdUsers[1]._id;

        const sampleFlights = flights.map((flight) => {
            return { ...flight, staffId: staffUser };
        });

        await Flight.insertMany(sampleFlights);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Booking.deleteMany();
        await Flight.deleteMany();
        await User.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
