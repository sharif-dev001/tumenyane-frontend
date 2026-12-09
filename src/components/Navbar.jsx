import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isLoggedIn, logout, getRole, getToken } from '../utils/auth';
import { Home, LogOut, PlusCircle, Bell, MessageSquare, User, ShieldAlert } from 'lucide-react';
import axios from 'axios';

export default function Navbar() {
  const navigate = useNavigate();
  const loggedIn = isLoggedIn();
  const role = getRole();
  const [unreadCount, setUnreadCount] = useState(0);

  // Fetch notifications if the user is a landlord
  useEffect(() => {
    if (loggedIn && role === 'landlord') {
      axios.get('http://127.0.0.1:8000/my-inquiries', {
        headers: { Authorization: `Bearer ${getToken()}` }
      })
      .then(res => {
        setUnreadCount(res.data.length); 
      })
      .catch(err => console.error(err));
    }
  }, [loggedIn, role]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <Home size={24} />
            </div>
            <span className="text-2xl font-bold text-gray-900 tracking-tight">SouthRentals</span>
          </Link>

          {/* Right Side Links */}
          <div className="flex items-center gap-6">
            {loggedIn ? (
              <>
                {/* --- ADMIN LINK --- */}
                {role === 'admin' && (
                  <Link to="/admin" className="flex items-center gap-2 text-red-600 font-bold hover:text-red-700 transition">
                    <ShieldAlert size={18} /> Admin
                  </Link>
                )}

                {role === 'landlord' ? (
                  // --- LANDLORD NAVIGATION ---
                  <>
                    <Link to="/dashboard" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium transition">
                      <PlusCircle size={18} /> Dashboard
                    </Link>

                    <Link to="/my-inquiries" className="relative p-2 text-gray-600 hover:text-blue-600 transition">
                      <Bell size={22} />
                      {unreadCount > 0 && (
                        <span className="absolute top-1 right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                          {unreadCount}
                        </span>
                      )}
                    </Link>
                  </>
                ) : role === 'tenant' ? (
                  // --- TENANT NAVIGATION ---
                  <Link to="/my-messages" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium transition">
                    <MessageSquare size={18} /> My Messages
                  </Link>
                ) : null}
                
                {/* Profile Link (Shared) */}
                <Link to="/profile" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium transition">
                  <User size={18} /> Profile
                </Link>

                {/* Logout Button (Shared) */}
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-gray-600 hover:text-red-600 font-medium transition"
                >
                  <LogOut size={18} /> Logout
                </button>
              </>
            ) : (
              // --- LOGGED OUT NAVIGATION ---
              <>
                <Link to="/login" className="text-gray-600 hover:text-blue-600 font-medium transition">
                  Log in
                </Link>
                <Link to="/register" className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition shadow-sm">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}