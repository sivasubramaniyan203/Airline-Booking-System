import Footer from '../components/Footer';

const About = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 py-20 text-center text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-white/5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
                <h1 className="text-5xl font-extrabold mb-4 relative z-10">About SkyBooker</h1>
                <p className="text-xl text-blue-100 max-w-2xl mx-auto relative z-10">
                    Your trusted partner for seamless interactions and unforgettable journeys.
                </p>
                {/* Decorative circle */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
            </div>

            <div className="container mx-auto px-6 py-16 flex-grow">
                {/* Mission Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
                    <div>
                        <div className="relative">
                            <img
                                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop"
                                alt="Team collaboration"
                                className="rounded-2xl shadow-2xl relative z-10"
                            />
                            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-blue-100 rounded-full -z-0"></div>
                            <div className="absolute -top-6 -left-6 w-32 h-32 bg-indigo-100 rounded-full -z-0"></div>
                        </div>
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
                        <p className="text-gray-600 text-lg leading-relaxed mb-6">
                            At SkyBooker, we believe that travel should be accessible, affordable, and hassle-free for everyone.
                            Our mission is to connect people with their dream destinations through cutting-edge technology and
                            exceptional customer service.
                        </p>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            Whether you're traveling for business or leisure, we strive to provide the most competitive prices
                            and a seamless booking experience that lets you focus on the journey, not the logistics.
                        </p>
                    </div>
                </div>

                {/* Stats Section */}
                <div className="bg-white rounded-2xl shadow-xl p-10 mb-20 transform hover:-translate-y-1 transition duration-300">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-100">
                        <div className="p-4">
                            <div className="text-4xl font-bold text-blue-600 mb-2">1M+</div>
                            <div className="text-gray-500 font-medium">Happy Travelers</div>
                        </div>
                        <div className="p-4">
                            <div className="text-4xl font-bold text-indigo-600 mb-2">500+</div>
                            <div className="text-gray-500 font-medium">Destinations</div>
                        </div>
                        <div className="p-4">
                            <div className="text-4xl font-bold text-purple-600 mb-2">24/7</div>
                            <div className="text-gray-500 font-medium">Customer Support</div>
                        </div>
                    </div>
                </div>

                {/* Why Choose Us */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-12">Why Choose SkyBooker?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition">
                            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-6">
                                💎
                            </div>
                            <h3 className="text-xl font-bold mb-3">Best Deals</h3>
                            <p className="text-gray-500">We partner with over 600 airlines to bring you the lowest prices on the market, guaranteed.</p>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition">
                            <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-6">
                                🔒
                            </div>
                            <h3 className="text-xl font-bold mb-3">Secure Booking</h3>
                            <p className="text-gray-500">Your data is protected with state-of-the-art encryption standards. Book with 100% confidence.</p>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition">
                            <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-6">
                                🌍
                            </div>
                            <h3 className="text-xl font-bold mb-3">Worldwide Coverage</h3>
                            <p className="text-gray-500">From major metropolises to hidden gems, we take you anywhere you want to go.</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* Added Footer here explicitly since it was removed from global layout */}
            <Footer />
        </div>
    );
};

export default About;
