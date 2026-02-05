import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const FlightCard = ({ flight }) => {
    const navigate = useNavigate();
    const [imageError, setImageError] = useState(false);

    const formatTime = (dateString) => {
        return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const handleBook = () => {
        navigate(`/book/${flight._id}`);
    };

    const handleImageError = () => {
        console.warn(`Failed to load logo for ${flight.airlineName}`);
        setImageError(true);
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-4 flex flex-col md:flex-row justify-between items-center hover:shadow-xl hover:border-blue-100 transition-all duration-300 group">
            <div className="flex items-center space-x-6 mb-4 md:mb-0 w-full md:w-1/4">
                <div className="w-16 h-16 rounded-xl border border-gray-200 p-2 bg-gradient-to-br from-gray-50 to-white flex items-center justify-center shadow-sm overflow-hidden">
                    {!imageError ? (
                        <img
                            src={flight.airlineLogo}
                            alt={flight.airlineName}
                            className="w-full h-full object-contain"
                            onError={handleImageError}
                            loading="lazy"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg">
                            <span className="text-white font-bold text-lg">
                                {flight.airlineName.split(' ').map(word => word[0]).join('').substring(0, 2)}
                            </span>
                        </div>
                    )}
                </div>
                <div>
                    <h3 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition">{flight.airlineName}</h3>
                    <p className="text-gray-500 text-sm font-medium bg-gray-100 px-2 py-0.5 rounded inline-block mt-1">{flight.flightNumber}</p>
                </div>
            </div>

            <div className="flex-1 px-4 md:px-8 flex justify-between items-center text-center w-full md:w-auto mb-4 md:mb-0">
                <div className="text-left md:text-center">
                    <p className="font-bold text-2xl text-gray-800">{formatTime(flight.departureTime)}</p>
                    <p className="text-gray-500 text-sm font-medium">{flight.from}</p>
                </div>
                <div className="flex flex-col items-center flex-1 px-6">
                    <p className="text-xs text-gray-500 font-medium mb-1">{flight.duration}</p>
                    <div className="w-full h-px bg-gray-300 relative flex items-center justify-center">
                        <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                        <div className="absolute -top-3 text-lg text-blue-500">✈</div>
                    </div>
                    <p className="text-xs text-gray-400 mt-1 font-medium">{flight.stops === 0 ? 'Non-stop' : `${flight.stops} Stop(s)`}</p>
                </div>
                <div className="text-right md:text-center">
                    <p className="font-bold text-2xl text-gray-800">{formatTime(flight.arrivalTime)}</p>
                    <p className="text-gray-500 text-sm font-medium">{flight.to}</p>
                </div>
            </div>

            <div className="flex flex-row md:flex-col items-center md:items-end justify-between w-full md:w-auto border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6 gap-4">
                <div className="text-left md:text-right">
                    <p className="text-3xl font-bold text-blue-600">${flight.price}</p>
                    <p className="text-xs text-gray-500 font-medium">{flight.availableSeats} seats left</p>
                </div>
                <button
                    onClick={handleBook}
                    className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-3 rounded-xl hover:from-orange-600 hover:to-red-600 transition duration-300 font-bold shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                    Book Now
                </button>
            </div>
        </div>
    );
};

export default FlightCard;
