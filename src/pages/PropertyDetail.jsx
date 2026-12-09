import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { getToken, getRole } from '../utils/auth';
import { MapPin, Bed, Bath, Square, CheckCircle, X } from 'lucide-react';

export default function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  
  // State for the modal
  const [showModal, setShowModal] = useState(false);
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/properties/${id}`)
      .then(res => setProperty(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleContactClick = () => {
    const token = getToken();
    if (!token) {
      toast.error('Please login to contact the landlord');
      navigate('/login');
      return;
    }
    if (getRole() === 'landlord') {
      toast.error('You are logged in as a landlord. Only tenants can send inquiries.');
      return;
    }
    setShowModal(true);
  };

  const handleSendInquiry = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await axios.post(`http://127.0.0.1:8000/properties/${id}/inquiries`, 
        { message: message },
        { headers: { Authorization: `Bearer ${getToken()}` } }
      );
      toast.success('Message sent to landlord successfully!');
      setShowModal(false);
      setMessage('');
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Failed to send message');
    } finally {
      setSending(false);
    }
  };

  if (!property) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 relative">
      <div className="max-w-5xl mx-auto">
        <Link to="/" className="text-blue-600 hover:underline mb-4 inline-block font-medium">
          ← Back to Search
        </Link>
        
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          {/* Header & Images */}
          <div className="p-6 md:p-8">
            <h1 className="text-3xl font-bold text-gray-900">{property.title}</h1>
            <p className="flex items-center gap-1 text-gray-500 mt-2">
              <MapPin size={18} /> {property.district}, {property.sector}, {property.cell}, {property.village}
            </p>
            
            <div className="flex gap-4 overflow-x-auto my-6 pb-2">
              {property.images.length > 0 ? property.images.map((img, idx) => (
                <img key={idx} src={`http://127.0.0.1:8000${img}`} alt="House" className="h-72 w-auto rounded-lg object-cover shadow-sm" />
              )) : (
                <div className="h-72 w-full bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">No Images Available</div>
              )}
            </div>
          </div>

          {/* Details Section */}
          <div className="border-t border-gray-100 p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <div>
                <h2 className="text-xl font-semibold mb-2">Description</h2>
                <p className="text-gray-700 leading-relaxed">{property.description}</p>
              </div>
              
              <div>
                <h2 className="text-xl font-semibold mb-3">Property Details</h2>
                <div className="flex flex-wrap gap-6 text-gray-700">
                  <span className="flex items-center gap-2"><Bed className="text-blue-600"/> {property.bedrooms} Bedrooms</span>
                  <span className="flex items-center gap-2"><CheckCircle className="text-blue-600"/> {property.saloons} Saloons</span>
                  <span className="flex items-center gap-2"><Bath className="text-blue-600"/> {property.bathrooms} Bathrooms</span>
                  <span className="flex items-center gap-2"><Square className="text-blue-600"/> {property.area_sqm} sqm</span>
                </div>
                <p className="mt-3 font-medium text-gray-800">
                  Furnished: <span className="text-blue-600">{property.is_furnished ? 'Yes' : 'No'}</span>
                </p>
              </div>
            </div>

            {/* Sidebar / Contact Box */}
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 h-fit">
              <h3 className="text-2xl font-bold text-blue-600 mb-2">{property.price.toLocaleString()} RWF <span className="text-sm font-normal text-gray-500">/ month</span></h3>
              <p className="text-sm text-gray-500 mb-6">Published on {new Date(property.published_at).toLocaleDateString()}</p>
              
              <button 
                onClick={handleContactClick}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition shadow-sm"
              >
                Contact Landlord
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- CONTACT MODAL --- */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6 relative">
            <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>
            <h2 className="text-2xl font-bold mb-2">Contact Landlord</h2>
            <p className="text-gray-500 mb-6 text-sm">Send a message regarding "{property.title}".</p>
            
            <form onSubmit={handleSendInquiry}>
              <textarea 
                required
                rows="4"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                placeholder="Hello, I am interested in this house. Is it available for viewing this weekend?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              ></textarea>
              
              <button 
                type="submit" 
                disabled={sending}
                className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
              >
                {sending ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}