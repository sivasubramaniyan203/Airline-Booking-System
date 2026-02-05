import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import FlightCard from '../components/FlightCard';
import Footer from '../components/Footer';

const FlightList = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [flights, setFlights] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const from = searchParams.get('from');
    const to = searchParams.get('to');
    const date = searchParams.get('date');

    useEffect(() => {
        const fetchFlights = async () => {
            setLoading(true);
            setError('');
            try {
                const query = new URLSearchParams();
                if (from) query.append('from', from);
                if (to) query.append('to', to);
                if (date) query.append('date', date);

                const url = `http://localhost:5000/api/flights/search?${query.toString()}`;
                console.log('🔍 Fetching flights from:', url);
                console.log('📋 Search params:', { from, to, date });

                const { data } = await axios.get(url);
                console.log('✅ Flights received:', data.length, 'flights');
                console.log('📦 First flight:', data[0]);

                setFlights(data);
                setLoading(false);
            } catch (err) {
                console.error('❌ Error fetching flights:', err);
                console.error('Error details:', err.response?.data || err.message);
                setError('Failed to fetch flights. Please try again.');
                setLoading(false);
            }
        };

        if (from || to || date) {
            console.log('🚀 Starting flight search with params:', { from, to, date });
            fetchFlights();
        } else {
            // If no params, fetch all
            const fetchAll = async () => {
                setLoading(true);
                try {
                    const url = 'http://localhost:5000/api/flights';
                    console.log('🔍 Fetching all flights from:', url);

                    const { data } = await axios.get(url);
                    console.log('✅ All flights received:', data.length, 'flights');

                    setFlights(data);
                    setLoading(false);
                } catch (err) {
                    console.error('❌ Error fetching all flights:', err);
                    console.error('Error details:', err.response?.data || err.message);
                    setError('Failed to fetch flights. Please try again.');
                    setLoading(false);
                }
            }
            console.log('🚀 No search params, fetching all flights');
            fetchAll();
        }
    }, [from, to, date]);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <div className="container mx-auto px-6 py-8 flex-grow">
                {/* Search Summary Header */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <div className="flex justify-between items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">
                                {from || to ? 'Flight Search Results' : 'All Available Flights'}
                            </h2>
                            <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                                {from && (
                                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
                                        From: {from}
                                    </span>
                                )}
                                {to && (
                                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium">
                                        To: {to}
                                    </span>
                                )}
                                {date && (
                                    <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full font-medium">
                                        Date: {new Date(date).toLocaleDateString()}
                                    </span>
                                )}
                            </div>
                        </div>
                        <button
                            onClick={() => navigate('/')}
                            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-lg transition duration-200"
                        >
                            New Search
                        </button>
                    </div>
                    {!loading && !error && (
                        <p className="mt-4 text-gray-700 font-medium">
                            Found <span className="text-blue-600 font-bold">{flights.length}</span> flight{flights.length !== 1 ? 's' : ''}
                        </p>
                    )}
                </div>

                {/* Results Section */}
                {loading ? (
                    <div className="text-center py-20">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                        <p className="mt-4 text-gray-600 font-medium">Searching for flights...</p>
                    </div>
                ) : error ? (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
                        <svg className="mx-auto h-12 w-12 text-red-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-red-800 font-semibold text-lg">{error}</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="mt-4 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
                        >
                            Try Again
                        </button>
                    </div>
                ) : flights.length === 0 ? (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center">
                        <svg className="mx-auto h-12 w-12 text-yellow-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-yellow-800 font-semibold text-lg mb-2">No flights found</p>
                        <p className="text-yellow-700 mb-4">Try adjusting your search criteria</p>
                        <button
                            onClick={() => navigate('/')}
                            className="bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
                        >
                            Back to Search
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {flights.map((flight) => (
                            <FlightCard key={flight._id} flight={flight} />
                        ))}
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default FlightList;
