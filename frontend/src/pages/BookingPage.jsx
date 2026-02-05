import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const BookingPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [flight, setFlight] = useState(null);
    const [passengers, setPassengers] = useState([{ name: '', age: '', gender: 'Male' }]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchFlight = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/flights/${id}`);
                setFlight(data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch flight details');
                setLoading(false);
            }
        };

        fetchFlight();
    }, [id]);

    const handlePassengerChange = (index, field, value) => {
        const newPassengers = [...passengers];
        newPassengers[index][field] = value;
        setPassengers(newPassengers);
    };

    const addPassenger = () => {
        setPassengers([...passengers, { name: '', age: '', gender: 'Male' }]);
    };

    const removePassenger = (index) => {
        const newPassengers = passengers.filter((_, i) => i !== index);
        setPassengers(newPassengers);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user) {
            navigate('/login');
            return;
        }

        try {
            const token = user.token;
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            };

            const totalAmount = flight.price * passengers.length;

            await axios.post(
                'http://localhost:5000/api/bookings',
                {
                    flightId: id,
                    passengers,
                    totalAmount,
                },
                config
            );

            navigate('/my-bookings');
        } catch (err) {
            setError(err.response?.data?.message || 'Booking failed');
        }
    };

    if (loading) return <div className="text-center py-10">Loading...</div>;
    if (error) return <div className="text-center py-10 text-red-500">{error}</div>;
    if (!flight) return <div className="text-center py-10">Flight not found</div>;

    return (
        <div className="container mx-auto px-6 py-8 min-h-screen bg-gray-50">
            <h2 className="text-3xl font-bold mb-6">Book Flight: {flight.airlineName} ({flight.flightNumber})</h2>

            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <p className="text-gray-600">From: <span className="font-bold">{flight.from}</span></p>
                        <p className="text-gray-600">Departure: <span className="font-bold">{new Date(flight.departureTime).toLocaleString()}</span></p>
                    </div>
                    <div>
                        <p className="text-gray-600">To: <span className="font-bold">{flight.to}</span></p>
                        <p className="text-gray-600">Price per person: <span className="font-bold text-blue-600">${flight.price}</span></p>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold mb-4">Passenger Details</h3>

                {passengers.map((passenger, index) => (
                    <div key={index} className="border-b border-gray-200 pb-4 mb-4">
                        <div className="flex justify-between items-center mb-2">
                            <h4 className="font-medium">Passenger {index + 1}</h4>
                            {passengers.length > 1 && (
                                <button type="button" onClick={() => removePassenger(index)} className="text-red-500 text-sm">Remove</button>
                            )}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <input
                                type="text"
                                placeholder="Full Name"
                                required
                                className="border rounded px-3 py-2"
                                value={passenger.name}
                                onChange={(e) => handlePassengerChange(index, 'name', e.target.value)}
                            />
                            <input
                                type="number"
                                placeholder="Age"
                                required
                                className="border rounded px-3 py-2"
                                value={passenger.age}
                                onChange={(e) => handlePassengerChange(index, 'age', e.target.value)}
                            />
                            <select
                                value={passenger.gender}
                                onChange={(e) => handlePassengerChange(index, 'gender', e.target.value)}
                                className="border rounded px-3 py-2"
                            >
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                    </div>
                ))}

                <button
                    type="button"
                    onClick={addPassenger}
                    className="text-blue-600 font-medium mb-6 hover:underline"
                >
                    + Add Passenger
                </button>

                <div className="border-t pt-4">
                    <div className="flex justify-between items-center mb-6">
                        <span className="text-xl font-bold">Total Amount:</span>
                        <span className="text-2xl font-bold text-blue-600">${flight.price * passengers.length}</span>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition duration-300"
                    >
                        Confirm Booking
                    </button>
                </div>
            </form>
        </div>
    );
};

export default BookingPage;
