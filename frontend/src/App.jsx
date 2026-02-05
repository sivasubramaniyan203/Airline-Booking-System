import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import { AuthProvider } from './context/AuthContext';

import FlightList from './pages/FlightList';
import BookingPage from './pages/BookingPage';

import UserDashboard from './pages/UserDashboard';

import AdminDashboard from './pages/AdminDashboard';

import StaffDashboard from './pages/StaffDashboard';

import About from './pages/About';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-container flex flex-col min-h-screen">
          <Navbar />
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/flights" element={<FlightList />} />
              <Route path="/book/:id" element={<BookingPage />} />
              <Route path="/my-bookings" element={<UserDashboard />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/staff/dashboard" element={<StaffDashboard />} />
            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
