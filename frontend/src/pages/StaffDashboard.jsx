import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const StaffDashboard = () => {
    const { user } = useContext(AuthContext);
    const [flights, setFlights] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentFlight, setCurrentFlight] = useState(null);
    const [formData, setFormData] = useState({
        airlineName: '',
        airlineLogo: '',
        flightNumber: '',
        from: '',
        to: '',
        departureTime: '',
        arrivalTime: '',
        duration: '',
        price: '',
        totalSeats: '',
        stops: 0,
    });

    useEffect(() => {
        const fetchFlights = async () => {
            // Ideally we should have an endpoint specifically for staff's flights
            // For now we can fetch all and filter client side or use the general GET which returns all
            // A better backend design would be GET /api/flights/myflights
            try {
                const { data } = await axios.get('http://localhost:5000/api/flights');
                // Filter filtering logic if necessary, though typical permissions should filter on BE
                // For this demo, let's assume staff sees all flights or we implement logic
                setFlights(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchFlights();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            if (isEditing) {
                const { data } = await axios.put(`http://localhost:5000/api/flights/${currentFlight._id}`, formData, config);
                setFlights(flights.map(f => f._id === currentFlight._id ? data : f));
                setIsEditing(false);
                setCurrentFlight(null);
            } else {
                const { data } = await axios.post('http://localhost:5000/api/flights', formData, config);
                setFlights([...flights, data]);
            }

            // Reset form
            setFormData({
                airlineName: '',
                airlineLogo: '',
                flightNumber: '',
                from: '',
                to: '',
                departureTime: '',
                arrivalTime: '',
                duration: '',
                price: '',
                totalSeats: '',
                stops: 0,
            });
        } catch (error) {
            alert('Operation failed');
            console.error(error);
        }
    };

    const handleEdit = (flight) => {
        setIsEditing(true);
        setCurrentFlight(flight);
        setFormData({
            airlineName: flight.airlineName,
            airlineLogo: flight.airlineLogo,
            flightNumber: flight.flightNumber,
            from: flight.from,
            to: flight.to,
            departureTime: new Date(flight.departureTime).toISOString().slice(0, 16),
            arrivalTime: new Date(flight.arrivalTime).toISOString().slice(0, 16),
            duration: flight.duration,
            price: flight.price,
            totalSeats: flight.totalSeats,
            stops: flight.stops,
        });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                };
                await axios.delete(`http://localhost:5000/api/flights/${id}`, config);
                setFlights(flights.filter(f => f._id !== id));
            } catch (error) {
                alert('Delete failed');
            }
        }
    };

    if (!user || (user.role !== 'staff' && user.role !== 'admin')) {
        return <div className="text-center py-10 text-red-500">Access Denied</div>;
    }

    return (
        <div className="container mx-auto px-6 py-8 min-h-screen bg-gray-50">
            <h2 className="text-3xl font-bold mb-6">Staff Dashboard - Manage Flights</h2>

            {/* Add/Edit Form */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                <h3 className="text-xl font-bold mb-4">{isEditing ? 'Edit Flight' : 'Add New Flight'}</h3>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input name="airlineName" placeholder="Airline Name" value={formData.airlineName} onChange={handleChange} className="border p-2 rounded" required />
                    <input name="airlineLogo" placeholder="Logo URL" value={formData.airlineLogo} onChange={handleChange} className="border p-2 rounded" required />
                    <input name="flightNumber" placeholder="Flight Number" value={formData.flightNumber} onChange={handleChange} className="border p-2 rounded" required />
                    <input name="from" placeholder="From" value={formData.from} onChange={handleChange} className="border p-2 rounded" required />
                    <input name="to" placeholder="To" value={formData.to} onChange={handleChange} className="border p-2 rounded" required />
                    <input type="datetime-local" name="departureTime" value={formData.departureTime} onChange={handleChange} className="border p-2 rounded" required />
                    <input type="datetime-local" name="arrivalTime" value={formData.arrivalTime} onChange={handleChange} className="border p-2 rounded" required />
                    <input name="duration" placeholder="Duration (e.g. 2h 30m)" value={formData.duration} onChange={handleChange} className="border p-2 rounded" required />
                    <input type="number" name="price" placeholder="Price" value={formData.price} onChange={handleChange} className="border p-2 rounded" required />
                    <input type="number" name="totalSeats" placeholder="Total Seats" value={formData.totalSeats} onChange={handleChange} className="border p-2 rounded" required />
                    <input type="number" name="stops" placeholder="Stops" value={formData.stops} onChange={handleChange} className="border p-2 rounded" required />

                    <div className="md:col-span-2">
                        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 w-full md:w-auto">
                            {isEditing ? 'Update Flight' : 'Add Flight'}
                        </button>
                        {isEditing && (
                            <button
                                type="button"
                                onClick={() => { setIsEditing(false); setCurrentFlight(null); setFormData({}); }}
                                className="ml-4 text-gray-600 hover:text-gray-800"
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* Flights List */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <h3 className="text-xl font-bold p-6 border-b">Existing Flights</h3>
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-6 py-3 text-left">Airline</th>
                                <th className="px-6 py-3 text-left">Flight No</th>
                                <th className="px-6 py-3 text-left">Route</th>
                                <th className="px-6 py-3 text-left">Price</th>
                                <th className="px-6 py-3 text-left">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {flights.map(f => (
                                <tr key={f._id}>
                                    <td className="px-6 py-4">{f.airlineName}</td>
                                    <td className="px-6 py-4">{f.flightNumber}</td>
                                    <td className="px-6 py-4">{f.from} &rarr; {f.to}</td>
                                    <td className="px-6 py-4">${f.price}</td>
                                    <td className="px-6 py-4 space-x-2">
                                        <button onClick={() => handleEdit(f)} className="text-blue-600 hover:underline">Edit</button>
                                        <button onClick={() => handleDelete(f._id)} className="text-red-600 hover:underline">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default StaffDashboard;
