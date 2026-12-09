import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { getToken, getRole } from '../utils/auth';
import { User, Mail, Phone, Lock, ShieldCheck, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Profile() {
  const navigate = useNavigate();
  const role = getRole();
  
  // Password form state
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    
    if (newPassword !== confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    setLoading(true);
    try {
      await axios.post('http://127.0.0.1:8000/change-password', 
        { old_password: oldPassword, new_password: newPassword },
        { headers: { Authorization: `Bearer ${getToken()}` } }
      );
      toast.success('Password changed successfully!');
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        
        {/* Back Button */}
        <button 
          onClick={() => navigate(role === 'landlord' ? '/dashboard' : '/')} 
          className="flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-6 font-medium"
        >
          <ArrowLeft size={18} /> Back to {role === 'landlord' ? 'Dashboard' : 'Home'}
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* User Info Sidebar */}
          <div className="md:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
            <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <User size={40} />
            </div>
            <h2 className="text-xl font-bold text-center text-gray-900 mb-6">My Account</h2>
            
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3 text-gray-700">
                <ShieldCheck size={18} className="text-gray-400" />
                <span className="capitalize font-semibold text-blue-600">{role}</span>
              </div>
              <p className="text-xs text-gray-500 mt-2">You are logged in as a {role}.</p>
            </div>
          </div>

          {/* Change Password Form */}
          <div className="md:col-span-2 bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Security Settings</h2>
            <p className="text-gray-500 mb-6 text-sm">Update your password to keep your account secure. You must know your current password to set a new one.</p>

            <form onSubmit={handleChangePassword} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400"><Lock size={18} /></div>
                  <input 
                    type="password" required placeholder="Enter current password"
                    className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    value={oldPassword} onChange={(e) => setOldPassword(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                  <input 
                    type="password" required placeholder="Min 6 characters"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                  <input 
                    type="password" required placeholder="Repeat new password"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition shadow-md disabled:opacity-50 mt-4"
              >
                {loading ? 'Updating...' : 'Update Password'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}