import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const UserDashboard = () => {
    const { user } = useContext(AuthContext);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                };

                const { data } = await axios.get('http://localhost:5000/api/bookings/mybookings', config);
                setBookings(data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch bookings');
                setLoading(false);
            }
        };

        if (user) {
            fetchBookings();
        }
    }, [user]);

    const handleCancel = async (id) => {
        if (window.confirm('Are you sure you want to cancel this booking?')) {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                };
                await axios.put(`http://localhost:5000/api/bookings/${id}/cancel`, {}, config);

                // Update local state
                setBookings(bookings.map(booking =>
                    booking._id === id ? { ...booking, bookingStatus: 'Cancelled' } : booking
                ));
            } catch (err) {
                alert('Failed to cancel booking');
            }
        }
    };

    if (loading) return <div className="text-center py-10">Loading...</div>;
    if (error) return <div className="text-center py-10 text-red-500">{error}</div>;

    return (
        <div className="container mx-auto px-6 py-8 min-h-screen bg-gray-50">
            <h2 className="text-3xl font-bold mb-6">My Bookings</h2>

            {bookings.length === 0 ? (
                <div className="text-center py-10 bg-white rounded-lg shadow">
                    <p className="text-gray-500">You have no bookings yet.</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {bookings.map((booking) => (
                        <div key={booking._id} className="bg-white rounded-lg shadow-md p-6">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                                <div>
                                    <h3 className="text-xl font-bold">{booking.flightId.airlineName} ({booking.flightId.flightNumber})</h3>
                                    <p className="text-gray-600">
                                        {booking.flightId.from} &rarr; {booking.flightId.to}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        Departure: {new Date(booking.flightId.departureTime).toLocaleString()}
                                    </p>
                                </div>
                                <div className="mt-4 md:mt-0 text-right">
                                    <p className="text-lg font-bold">${booking.totalAmount}</p>
                                    <span
                                        className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${booking.bookingStatus === 'Confirmed'
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-red-100 text-red-800'
                                            }`}
                                    >
                                        {booking.bookingStatus}
                                    </span>
                                </div>
                            </div>

                            <div className="border-t pt-4">
                                <h4 className="font-semibold mb-2">Passengers:</h4>
                                <ul className="list-disc list-inside text-gray-700 mb-4">
                                    {booking.passengers.map((p, idx) => (
                                        <li key={idx}>{p.name} ({p.age}, {p.gender})</li>
                                    ))}
                                </ul>

                                {booking.bookingStatus === 'Confirmed' && new Date(booking.flightId.departureTime) > new Date() && (
                                    <button
                                        onClick={() => handleCancel(booking._id)}
                                        className="text-red-600 hover:underline text-sm"
                                    >
                                        Cancel Booking
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UserDashboard;
