import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

const Home = () => {
    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');
    const [date, setDate] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        navigate(`/flights?from=${from.trim()}&to=${to.trim()}&date=${date}`);
    };

    const destinations = [
        {
            id: 1,
            name: "Paris, France",
            image: "https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
            price: "$450"
        },
        {
            id: 2,
            name: "Tokyo, Japan",
            image: "https://images.pexels.com/photos/2614818/pexels-photo-2614818.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
            price: "$850"
        },
        {
            id: 3,
            name: "New York, USA",
            image: "https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
            price: "$300"
        },
        {
            id: 4,
            name: "Dubai, UAE",
            image: "https://images.pexels.com/photos/1534411/pexels-photo-1534411.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
            price: "$550"
        },
        {
            id: 5,
            name: "Singapore",
            image: "https://images.unsplash.com/photo-1565967511849-76a60a516170?q=80&w=2072&auto=format&fit=crop",
            price: "$600"
        },
        {
            id: 6,
            name: "Rome, Italy",
            image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1996&auto=format&fit=crop",
            price: "$480"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Hero Section */}
            <div
                className="relative bg-cover bg-center h-[500px] flex items-center justify-center transition-all duration-500"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop")' }}
            >
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative z-10 text-center text-white px-4">
                    <h1 className="text-5xl font-extrabold mb-4 drop-shadow-md animate-fade-in-down">
                        Explore the World
                    </h1>
                    <p className="text-xl font-medium mb-8 drop-shadow-sm max-w-2xl mx-auto animate-fade-in-up">
                        Find the best deals on flights and discover your next dream destination.
                    </p>
                </div>
            </div>

            {/* Search Form - Floating overlap */}
            <div className="container mx-auto px-6 -mt-24 relative z-20">
                <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-8 border border-gray-100">
                    <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
                        <div className="flex flex-col">
                            <label className="text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">From</label>
                            <input
                                type="text"
                                placeholder="City or Airport"
                                className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                value={from}
                                onChange={(e) => setFrom(e.target.value)}
                                required
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">To</label>
                            <input
                                type="text"
                                placeholder="City or Airport"
                                className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                value={to}
                                onChange={(e) => setTo(e.target.value)}
                                required
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">
                                Departure
                            </label>
                            <input
                                type="date"
                                className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-gray-700"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <button
                                type="submit"
                                className="w-full bg-blue-600 text-white font-bold py-3.5 px-6 rounded-lg hover:bg-blue-700 transition duration-300 transform hover:scale-[1.02] shadow-lg"
                            >
                                Search Flights
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* Popular Destinations */}
            <div className="container mx-auto px-6 py-20">
                <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
                    Popular Destinations
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                    {destinations.map((item) => (
                        <div key={item.id} className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
                            <div className="aspect-video overflow-hidden relative">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition duration-300"></div>
                            </div>
                            <div className="p-6">
                                <div className="flex justify-between items-center mb-2">
                                    <h3 className="font-bold text-xl text-gray-800">{item.name}</h3>
                                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-semibold">Hot Deal</span>
                                </div>
                                <p className="text-gray-500 mb-4">
                                    Experience the magic of {item.name.split(',')[0]}. Unforgettable memories await.
                                </p>
                                <div className="flex justify-between items-center border-t border-gray-100 pt-4">
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase">Starting from</p>
                                        <p className="text-2xl font-bold text-blue-600">{item.price}</p>
                                    </div>
                                    <button
                                        onClick={() => navigate(`/flights?to=${item.name.split(',')[0].trim()}`)}
                                        className="text-blue-600 font-semibold hover:text-blue-800 transition"
                                    >
                                        View Details &rarr;
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Home;
