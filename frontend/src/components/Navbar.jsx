import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';

const Navbar = () => {
    const navigate = useNavigate();
    const { user, logout } = useContext(AuthContext);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 shadow-sm transition-all duration-300">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link to="/" className="flex items-center space-x-2 group">
                    <span className="text-2xl">✈️</span>
                    <span className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 group-hover:from-blue-700 group-hover:to-indigo-700 transition">FlightHub</span>
                </Link>
                <div className="flex items-center space-x-8 font-medium">
                    <Link to="/" className="text-gray-600 hover:text-blue-600 transition hover:bg-blue-50 px-3 py-2 rounded-lg">
                        Home
                    </Link>
                    <Link to="/about" className="text-gray-600 hover:text-blue-600 transition hover:bg-blue-50 px-3 py-2 rounded-lg">
                        About
                    </Link>
                    {user ? (
                        <>
                            <Link to="/my-bookings" className="text-gray-600 hover:text-blue-600 transition hover:bg-blue-50 px-3 py-2 rounded-lg">
                                My Bookings
                            </Link>
                            {user.role === 'staff' && (
                                <Link to="/staff/dashboard" className="text-gray-600 hover:text-blue-600 transition hover:bg-blue-50 px-3 py-2 rounded-lg">
                                    Staff Dashboard
                                </Link>
                            )}
                            {user.role === 'admin' && (
                                <Link to="/admin/dashboard" className="text-gray-600 hover:text-blue-600 transition hover:bg-blue-50 px-3 py-2 rounded-lg">
                                    Admin Dashboard
                                </Link>
                            )}
                            <div className="flex items-center space-x-3 ml-2 pl-4 border-l border-gray-200">
                                <span className="text-sm text-gray-600 font-medium">Hi, {user.name.split(' ')[0]}</span>
                                <button
                                    onClick={handleLogout}
                                    className="bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition font-medium text-sm"
                                >
                                    Logout
                                </button>
                                {/* User Avatar Circle */}
                                <div className="relative group/avatar">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer ring-2 ring-blue-100 hover:ring-blue-300">
                                        {user.name.split(' ').map(word => word[0]).join('').substring(0, 2).toUpperCase()}
                                    </div>
                                    {/* Tooltip */}
                                    <div className="absolute right-0 top-12 bg-gray-900 text-white text-xs px-3 py-2 rounded-lg opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap shadow-lg">
                                        {user.name}
                                        <div className="absolute -top-1 right-4 w-2 h-2 bg-gray-900 transform rotate-45"></div>
                                    </div>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-gray-600 hover:text-blue-600 transition hover:bg-blue-50 px-3 py-2 rounded-lg">
                                Login
                            </Link>
                            <Link
                                to="/register"
                                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2.5 rounded-lg hover:shadow-lg hover:from-blue-700 hover:to-indigo-700 transition transform hover:-translate-y-0.5"
                            >
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
