import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Search, MapPin, Bed, Bath, CheckCircle, Home as HomeIcon, ShieldCheck, ArrowRight } from 'lucide-react';

export default function Home() {
  const [properties, setProperties] = useState([]);
  
  // Search filters state
  const [district, setDistrict] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [bedrooms, setBedrooms] = useState('');

  const fetchProperties = (signal) => {
    let url = 'http://127.0.0.1:8000/properties?';
    if (district) url += `district=${district}&`;
    if (maxPrice) url += `max_price=${maxPrice}&`;
    if (bedrooms) url += `bedrooms=${bedrooms}&`;

    axios.get(url, { signal })
      .then(res => setProperties(res.data))
      .catch(err => {
        if (err.name !== 'CanceledError' && err.code !== 'ERR_CANCELED') {
          console.error(err);
        }
      });
  };

  useEffect(() => {
    const controller = new AbortController();
    fetchProperties(controller.signal);
    return () => controller.abort();
  }, [district, maxPrice, bedrooms]);

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* HERO SECTION WITH BACKGROUND IMAGE */}
      <div className="relative bg-gray-900 py-24 md:py-32 px-4 text-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Modern House" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-blue-500/20 text-blue-300 text-sm font-semibold mb-6 border border-blue-500/30 backdrop-blur-sm">
            <ShieldCheck size={16} /> 100% Verified Landlords
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight text-white leading-tight">
            Find a Home You Can <span className="text-blue-500">Trust.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 font-medium">
            Connect directly with verified landlords in Rwanda. No brokers, no hidden fees. Just real homes.
          </p>
        </div>
      </div>

      {/* SEARCH BAR (Floating) */}
      <div className="max-w-5xl mx-auto -mt-10 px-4 relative z-20">
        <div className="bg-white p-3 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-3 border border-gray-100">
          
          <div className="flex-1 relative">
            <MapPin className="absolute left-4 top-3.5 text-gray-400" size={20} />
            <select 
              className="w-full pl-11 p-3.5 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-600 outline-none appearance-none font-medium text-gray-700 cursor-pointer"
              value={district} onChange={(e) => setDistrict(e.target.value)}
            >
              <option value="">Any District</option>
              <option value="Huye">Huye</option>
              <option value="Gisagara">Gisagara</option>
              <option value="Nyamagabe">Nyamagabe</option>
              <option value="Nyanza">Nyanza</option>
            </select>
          </div>

          <div className="flex-1 relative">
            <Bed className="absolute left-4 top-3.5 text-gray-400" size={20} />
            <select 
              className="w-full pl-11 p-3.5 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-600 outline-none appearance-none font-medium text-gray-700 cursor-pointer"
              value={bedrooms} onChange={(e) => setBedrooms(e.target.value)}
            >
              <option value="">Any Bedrooms</option>
              <option value="1">1+ Beds</option>
              <option value="2">2+ Beds</option>
              <option value="3">3+ Beds</option>
              <option value="4">4+ Beds</option>
            </select>
          </div>

          <div className="flex-1 relative">
            <span className="absolute left-4 top-3.5 text-gray-400 font-bold">RWF</span>
            <input 
              type="number" 
              placeholder="Max Price"
              className="w-full pl-14 p-3.5 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-600 outline-none font-medium text-gray-700"
              value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>

          <button 
            onClick={() => fetchProperties()}
            className="bg-blue-600 text-white px-8 py-3.5 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg flex items-center justify-center gap-2 active:scale-95"
          >
            <Search size={20} /> Search
          </button>
        </div>
      </div>

      {/* TRUST BADGES */}
      <div className="max-w-5xl mx-auto px-4 mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
          <div className="bg-blue-50 p-3 rounded-full text-blue-600 mb-3"><ShieldCheck size={28} /></div>
          <h3 className="font-bold text-gray-900">Verified Listings</h3>
          <p className="text-sm text-gray-500 mt-1">Every house is checked by our team.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
          <div className="bg-blue-50 p-3 rounded-full text-blue-600 mb-3"><MapPin size={28} /></div>
          <h3 className="font-bold text-gray-900">Local Focus</h3>
          <p className="text-sm text-gray-500 mt-1">Serving the Southern Province perfectly.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
          <div className="bg-blue-50 p-3 rounded-full text-blue-600 mb-3"><CheckCircle size={28} /></div>
          <h3 className="font-bold text-gray-900">No Brokers</h3>
          <p className="text-sm text-gray-500 mt-1">Connect directly with the landlord.</p>
        </div>
      </div>

      {/* PROPERTY GRID */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900">Latest Properties</h2>
            <p className="text-gray-500 mt-1">Find your next home from our verified list.</p>
          </div>
          <span className="hidden md:block text-gray-500 font-medium">{properties.length} homes found</span>
        </div>
        
        {properties.length === 0 ? (
          <div className="text-center py-20 text-gray-500 bg-white rounded-2xl shadow-sm border border-gray-100">
            <HomeIcon size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-lg font-medium">No properties found matching your search.</p>
            <p className="text-sm text-gray-400 mt-2">Try adjusting your filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map(prop => (
              <div key={prop.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col">
                
                {/* Image */}
                <div className="h-56 bg-gray-200 relative overflow-hidden shrink-0">
                  {prop.images && prop.images.length > 0 ? (
                    <img src={`http://127.0.0.1:8000${prop.images[0]}`} alt={prop.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">No Image</div>
                  )}
                  
                  {/* Price Badge */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm text-gray-900 px-4 py-1.5 rounded-full text-sm font-bold shadow-sm">
                    {prop.price.toLocaleString()} RWF <span className="text-xs font-normal text-gray-500">/mo</span>
                  </div>

                  {/* Verified Badge */}
                  {prop.is_verified && (
                    <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm flex items-center gap-1">
                      <CheckCircle size={12} /> VERIFIED
                    </div>
                  )}
                </div>
                
                {/* Details */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-gray-900 truncate mb-1">{prop.title}</h3>
                  <p className="flex items-center gap-1.5 text-gray-500 text-sm mb-4">
                    <MapPin size={16} className="text-gray-400" /> {prop.district}, {prop.sector}
                  </p>
                  
                  <div className="flex gap-4 text-sm text-gray-600 bg-gray-50 p-3 rounded-xl border border-gray-100 mb-6 mt-auto">
                    <span className="flex items-center gap-1.5 font-medium"><Bed size={18} className="text-blue-600" /> {prop.bedrooms} Beds</span>
                    <span className="flex items-center gap-1.5 font-medium"><CheckCircle size={18} className="text-blue-600" /> {prop.saloons} Saloon</span>
                    <span className="flex items-center gap-1.5 font-medium"><Bath size={18} className="text-blue-600" /> {prop.bathrooms} Baths</span>
                  </div>

                  <Link 
                    to={`/property/${prop.id}`} 
                    className="block text-center w-full bg-gray-900 text-white py-3 rounded-xl font-semibold hover:bg-blue-600 transition-colors shadow-sm"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}