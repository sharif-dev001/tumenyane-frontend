import { useState, useEffect } from 'react';
import axios from 'axios';
import { getToken, getRole } from '../utils/auth';
import toast from 'react-hot-toast';
import { Users, Home, Trash2, ShieldAlert, CheckCircle, Clock } from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('pending');
  const [users, setUsers] = useState([]);
  const [properties, setProperties] = useState([]);
  const role = getRole();

  if (role !== 'admin') {
    return <div className="p-10 text-center text-red-600 font-bold">Access Denied. Admins Only.</div>;
  }

  const fetchData = () => {
    const config = { headers: { Authorization: `Bearer ${getToken()}` } };
    axios.get('http://127.0.0.1:8000/admin/users', config).then(res => setUsers(res.data));
    axios.get('http://127.0.0.1:8000/admin/properties', config).then(res => setProperties(res.data));
  };

  useEffect(() => { fetchData(); }, []);

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user permanently?")) return;
    try {
      await axios.delete(`http://127.0.0.1:8000/admin/users/${id}`, { headers: { Authorization: `Bearer ${getToken()}` } });
      toast.success('User deleted');
      fetchData();
    } catch (err) { toast.error('Failed to delete user'); }
  };

  const deleteProperty = async (id) => {
    if (!window.confirm("Delete this property permanently?")) return;
    try {
      await axios.delete(`http://127.0.0.1:8000/admin/properties/${id}`, { headers: { Authorization: `Bearer ${getToken()}` } });
      toast.success('Property deleted');
      fetchData();
    } catch (err) { toast.error('Failed to delete property'); }
  };

  const approveProperty = async (id) => {
    try {
      await axios.patch(`http://127.0.0.1:8000/admin/properties/${id}/verify`, {}, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      toast.success('Property Approved and Live!');
      fetchData();
    } catch (err) { toast.error('Failed to approve'); }
  };

  const pendingProperties = properties.filter(p => !p.is_verified);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <ShieldAlert size={36} className="text-red-600" />
          <h1 className="text-3xl font-bold text-gray-900">Admin Control Center</h1>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-4 mb-6">
          <button onClick={() => setActiveTab('pending')} className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold ${activeTab === 'pending' ? 'bg-yellow-500 text-white' : 'bg-white text-gray-700'}`}>
            <Clock size={20} /> Pending Approvals ({pendingProperties.length})
          </button>
          <button onClick={() => setActiveTab('properties')} className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold ${activeTab === 'properties' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}>
            <Home size={20} /> All Properties ({properties.length})
          </button>
          <button onClick={() => setActiveTab('users')} className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold ${activeTab === 'users' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}>
            <Users size={20} /> All Users ({users.length})
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          
          {/* PENDING TAB */}
          {activeTab === 'pending' && (
            <div>
              <h2 className="text-xl font-bold mb-4">Houses waiting for your verification</h2>
              {pendingProperties.length === 0 ? (
                <p className="text-gray-500">No pending properties. All caught up!</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pendingProperties.map(p => (
                    <div key={p.id} className="border border-yellow-200 bg-yellow-50 p-4 rounded-lg flex gap-4">
                      {p.images && p.images.length > 0 ? (
                        <img src={`http://127.0.0.1:8000${p.images[0]}`} alt="house" className="w-24 h-24 object-cover rounded-md" />
                      ) : (
                        <div className="w-24 h-24 bg-gray-200 rounded-md flex items-center justify-center text-xs">No Image</div>
                      )}
                      <div className="flex-1">
                        <h3 className="font-bold">{p.title}</h3>
                        <p className="text-sm text-gray-600">{p.district}, {p.sector}</p>
                        <p className="font-semibold text-blue-600">{p.price.toLocaleString()} RWF</p>
                        <div className="flex gap-2 mt-3">
                          <button onClick={() => approveProperty(p.id)} className="flex items-center gap-1 bg-green-600 text-white px-3 py-1.5 rounded text-sm hover:bg-green-700 transition">
                            <CheckCircle size={14} /> Approve
                          </button>
                          <button onClick={() => deleteProperty(p.id)} className="flex items-center gap-1 bg-red-100 text-red-600 px-3 py-1.5 rounded text-sm hover:bg-red-200 transition">
                            <Trash2 size={14} /> Reject
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ALL PROPERTIES TAB */}
          {activeTab === 'properties' && (
             <table className="w-full text-left">
              <thead>
                <tr className="border-b text-gray-500">
                  <th className="pb-3">Property</th>
                  <th className="pb-3">Location</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {properties.map(p => (
                  <tr key={p.id} className="border-b last:border-0">
                    <td className="py-4 font-semibold">{p.title}</td>
                    <td>{p.district}, {p.sector}</td>
                    <td>
                      {p.is_verified ? (
                        <span className="text-green-600 font-bold text-xs bg-green-50 px-2 py-1 rounded">VERIFIED</span>
                      ) : (
                        <span className="text-yellow-600 font-bold text-xs bg-yellow-50 px-2 py-1 rounded">PENDING</span>
                      )}
                    </td>
                    <td>
                      <button onClick={() => deleteProperty(p.id)} className="text-red-600 hover:bg-red-50 p-2 rounded">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* USERS TAB */}
          {activeTab === 'users' && (
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-gray-500">
                  <th className="pb-3">Name</th>
                  <th className="pb-3">Email</th>
                  <th className="pb-3">Role</th>
                  <th className="pb-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id} className="border-b last:border-0">
                    <td className="py-4 font-semibold">{u.name}</td>
                    <td>{u.email}</td>
                    <td><span className="bg-gray-100 px-2 py-1 rounded text-xs uppercase font-bold">{u.role}</span></td>
                    <td>
                      {u.role !== 'admin' && (
                        <button onClick={() => deleteUser(u.id)} className="text-red-600 hover:bg-red-50 p-2 rounded">
                          <Trash2 size={18} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}