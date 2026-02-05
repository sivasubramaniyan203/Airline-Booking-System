import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 border-t border-gray-800">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand / About */}
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                            <span className="mr-2">✈️</span>
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">SkyBooker</span>
                        </h3>
                        <p className="text-gray-400 leading-relaxed mb-6">
                            Book affordable flights to destinations worldwide. Enjoy easy booking, secure payments, and a smooth travel experience.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">🔗 Quick Links</h4>
                        <ul className="space-y-4">
                            <li><Link to="/" className="hover:text-blue-400 transition duration-300 flex items-center"><span className="mr-2">›</span>Home</Link></li>
                            <li><Link to="/flights" className="hover:text-blue-400 transition duration-300 flex items-center"><span className="mr-2">›</span>Search Flights</Link></li>
                            <li><Link to="/my-bookings" className="hover:text-blue-400 transition duration-300 flex items-center"><span className="mr-2">›</span>My Bookings</Link></li>
                            <li><Link to="/login" className="hover:text-blue-400 transition duration-300 flex items-center"><span className="mr-2">›</span>Login</Link></li>
                            <li><Link to="/register" className="hover:text-blue-400 transition duration-300 flex items-center"><span className="mr-2">›</span>Register</Link></li>
                        </ul>
                    </div>

                    {/* Travel Information */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">🧳 Travel Information</h4>
                        <ul className="space-y-4">
                            <li><span className="hover:text-blue-400 transition duration-300 cursor-pointer flex items-center"><span className="mr-2">›</span>Flight Status (Coming Soon)</span></li>
                            <li><span className="hover:text-blue-400 transition duration-300 cursor-pointer flex items-center"><span className="mr-2">›</span>Online Check-in</span></li>
                            <li><span className="hover:text-blue-400 transition duration-300 cursor-pointer flex items-center"><span className="mr-2">›</span>Baggage Policy</span></li>
                            <li><span className="hover:text-blue-400 transition duration-300 cursor-pointer flex items-center"><span className="mr-2">›</span>Travel Guidelines</span></li>
                            <li><span className="hover:text-blue-400 transition duration-300 cursor-pointer flex items-center"><span className="mr-2">›</span>FAQs</span></li>
                        </ul>
                    </div>

                    {/* Customer Support */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">📞 Customer Support</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <span className="mr-3 mt-1 text-blue-500">✉️</span>
                                <div>
                                    <span className="block text-xs text-gray-500 uppercase tracking-wider">Email</span>
                                    <a href="mailto:support@skybooker.com" className="text-white hover:text-blue-400 transition">support@skybooker.com</a>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-3 mt-1 text-blue-500">📱</span>
                                <div>
                                    <span className="block text-xs text-gray-500 uppercase tracking-wider">Phone</span>
                                    <a href="tel:+919876543210" className="text-white hover:text-blue-400 transition">+91 98765 43210</a>
                                </div>
                            </li>
                            <li className="flex items-center text-green-400 bg-green-400/10 px-4 py-3 rounded-lg border border-green-400/20">
                                <span className="w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse"></span>
                                24/7 Customer Support
                            </li>
                        </ul>

                        {/* Social Media */}
                        <div className="mt-8">
                            <h5 className="text-sm font-bold text-gray-400 mb-4 uppercase tracking-wider">🌍 Follow Us</h5>
                            <div className="flex space-x-4">
                                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-blue-600 transition duration-300 transform hover:-translate-y-1">
                                    FB
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-pink-600 transition duration-300 transform hover:-translate-y-1">
                                    IG
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-blue-400 transition duration-300 transform hover:-translate-y-1">
                                    TW
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-blue-700 transition duration-300 transform hover:-translate-y-1">
                                    LI
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Line */}
                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; 2026 SkyBooker. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition">Terms & Conditions</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
