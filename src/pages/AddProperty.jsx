import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { getToken } from '../utils/auth';

export default function AddProperty() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  // 1. State for the property details
  const [formData, setFormData] = useState({
    title: '', description: '', district: '', sector: '', cell: '', village: '',
    price: '', bedrooms: '', saloons: '', bathrooms: '', area_sqm: '', is_furnished: false
  });

  // 2. State for the image file
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const token = getToken();
    const config = { headers: { Authorization: `Bearer ${token}` } };

    try {
      // Step A: Create the property text data
      const propertyRes = await axios.post('http://127.0.0.1:8000/properties', 
        { ...formData, price: Number(formData.price), bedrooms: Number(formData.bedrooms), saloons: Number(formData.saloons), bathrooms: Number(formData.bathrooms), area_sqm: Number(formData.area_sqm) }, 
        config
      );
      
      const newPropertyId = propertyRes.data.id;

      // Step B: Upload the image if one was selected
      if (image) {
        const imageData = new FormData();
        imageData.append('file', image);
        await axios.post(`http://127.0.0.1:8000/properties/${newPropertyId}/images`, imageData, {
          headers: { 
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data' 
          }
        });
      }

      toast.success('Property published successfully!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Failed to publish property');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-md">
        <h1 className="text-2xl font-bold mb-6 text-gray-900">Publish a New Property</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Property Title</label>
              <input type="text" required className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="e.g. Modern 3-Bedroom House" onChange={(e) => setFormData({...formData, title: e.target.value})} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea required className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500" rows="3"
                placeholder="Describe the house..." onChange={(e) => setFormData({...formData, description: e.target.value})}></textarea>
            </div>
          </div>

          {/* Location */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">District</label>
              <input type="text" required className="w-full p-2 border rounded-lg" placeholder="Gasabo" onChange={(e) => setFormData({...formData, district: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sector</label>
              <input type="text" required className="w-full p-2 border rounded-lg" placeholder="Remera" onChange={(e) => setFormData({...formData, sector: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cell</label>
              <input type="text" required className="w-full p-2 border rounded-lg" placeholder="Rukiri" onChange={(e) => setFormData({...formData, cell: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Village</label>
              <input type="text" className="w-full p-2 border rounded-lg" placeholder="Amahoro" onChange={(e) => setFormData({...formData, village: e.target.value})} />
            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price (RWF)</label>
              <input type="number" required className="w-full p-2 border rounded-lg" placeholder="150000" onChange={(e) => setFormData({...formData, price: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Bedrooms</label>
              <input type="number" required className="w-full p-2 border rounded-lg" placeholder="3" onChange={(e) => setFormData({...formData, bedrooms: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Saloons</label>
              <input type="number" required className="w-full p-2 border rounded-lg" placeholder="1" onChange={(e) => setFormData({...formData, saloons: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Bathrooms</label>
              <input type="number" required className="w-full p-2 border rounded-lg" placeholder="2" onChange={(e) => setFormData({...formData, bathrooms: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Area (sqm)</label>
              <input type="number" required className="w-full p-2 border rounded-lg" placeholder="120" onChange={(e) => setFormData({...formData, area_sqm: e.target.value})} />
            </div>
            <div className="flex items-center pt-6">
              <input type="checkbox" className="w-5 h-5 text-blue-600 border-gray-300 rounded" 
                onChange={(e) => setFormData({...formData, is_furnished: e.target.checked})} />
              <label className="ml-2 block text-sm text-gray-700">Is Furnished?</label>
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cover Image</label>
            <input type="file" accept="image/*" required className="w-full p-2 border rounded-lg bg-gray-50"
              onChange={(e) => setImage(e.target.files[0])} />
          </div>

          <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50">
            {loading ? 'Publishing...' : 'Publish Property'}
          </button>
        </form>
      </div>
    </div>
  );
}