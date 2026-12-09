import { useState, useEffect } from 'react';
import axios from 'axios';
import { getToken, getRole } from '../utils/auth';
import { Link } from 'react-router-dom';
import { PlusCircle, Home, MessageSquare, Trash2, CheckCircle, XCircle, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const [properties, setProperties] = useState([]);
  const role = getRole();

  const fetchProperties = () => {
    axios.get('http://127.0.0.1:8000/my-properties', {
      headers: { Authorization: `Bearer ${getToken()}` }
    })
      .then(res => setProperties(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    if (role === 'landlord') fetchProperties();
  }, [role]);

  if (role !== 'landlord') {
    return <div className="p-10 text-center text-red-600 font-bold">Access Denied. You are not a landlord.</div>;
  }

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this property? This cannot be undone.")) return;
    try {
      await axios.delete(`http://127.0.0.1:8000/properties/${id}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      toast.success('Property deleted');
      fetchProperties();
    } catch (err) {
      toast.error('Failed to delete property');
    }
  };

  const toggleAvailability = async (id, currentStatus) => {
    try {
      await axios.patch(`http://127.0.0.1:8000/properties/${id}/availability`, 
        { is_available: !currentStatus },
        { headers: { Authorization: `Bearer ${getToken()}` } }
      );
      toast.success(`Marked as ${!currentStatus ? 'Available' : 'Rented'}`);
      fetchProperties();
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <h1 className="text-3xl font-bold text-gray-900">Landlord Dashboard</h1>
          
          <div className="flex gap-4">
            <Link to="/my-inquiries" className="flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-5 py-3 rounded-lg font-semibold hover:bg-gray-50 transition shadow-sm">
              <MessageSquare size={20} /> View Messages
            </Link>
            <Link to="/add-property" className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-blue-700 transition shadow-sm">
              <PlusCircle size={20} /> Add New Property
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4">My Properties</h2>
          
          {properties.length === 0 ? (
            <p className="text-gray-500">You haven't listed any properties yet.</p>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {properties.map(prop => (
                <div key={prop.id} className={`border p-4 rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${!prop.is_available ? 'bg-gray-50 opacity-75' : ''}`}>
                  
                  <div className="flex gap-4 items-center">
                    {prop.images && prop.images.length > 0 ? (
                      <img src={`http://127.0.0.1:8000${prop.images[0]}`} alt="House" className="w-24 h-24 object-cover rounded-md" />
                    ) : (
                      <div className="w-24 h-24 bg-gray-200 rounded-md flex items-center justify-center"><Home size={24} className="text-gray-400"/></div>
                    )}
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-lg">{prop.title}</h3>
                        {!prop.is_available && <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded font-bold uppercase">Rented</span>}
                        
                        {/* VERIFICATION BADGE */}
                        {prop.is_verified ? (
                          <span className="flex items-center gap-1 bg-green-100 text-green-700 text-xs px-2 py-1 rounded font-bold uppercase">
                            <CheckCircle size={12} /> Verified
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded font-bold uppercase">
                            <Clock size={12} /> Pending Approval
                          </span>
                        )}
                      </div>
                      <p className="text-gray-500 text-sm mt-1">{prop.district}, {prop.sector}</p>
                      <p className="text-blue-600 font-semibold mt-1">{prop.price.toLocaleString()} RWF</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 w-full md:w-auto mt-4 md:mt-0">
                    <Link to={`/property/${prop.id}`} className="text-sm bg-gray-100 px-3 py-2 rounded-lg hover:bg-gray-200 transition">
                      View
                    </Link>
                    <button 
                      onClick={() => toggleAvailability(prop.id, prop.is_available)}
                      className={`flex items-center gap-1 text-sm px-3 py-2 rounded-lg transition ${prop.is_available ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-blue-100 text-blue-700 hover:bg-blue-200'}`}
                    >
                      {prop.is_available ? <><CheckCircle size={16}/> Mark Rented</> : <><XCircle size={16}/> Mark Available</>}
                    </button>
                    <button 
                      onClick={() => handleDelete(prop.id)}
                      className="flex items-center gap-1 text-sm bg-red-100 text-red-600 px-3 py-2 rounded-lg hover:bg-red-200 transition"
                    >
                      <Trash2 size={16} /> Delete
                    </button>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}