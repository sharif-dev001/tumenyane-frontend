import { useState, useEffect } from 'react';
import axios from 'axios';
import { getToken } from '../utils/auth';
import { Link } from 'react-router-dom';
import { MessageSquare, ArrowLeft, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

export default function TenantMessages() {
  const [inquiries, setInquiries] = useState([]);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/my-sent-inquiries', {
      headers: { Authorization: `Bearer ${getToken()}` }
    })
      .then(res => setInquiries(res.data))
      .catch(err => toast.error('Failed to load your messages'));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="flex items-center gap-2 text-blue-600 hover:underline mb-6">
          <ArrowLeft size={18} /> Back to Home
        </Link>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
          <MessageSquare className="text-blue-600" size={32} /> My Messages
        </h1>

        {inquiries.length === 0 ? (
          <div className="bg-white p-8 rounded-xl text-center text-gray-500 shadow-sm">
            You haven't sent any messages to landlords yet.
          </div>
        ) : (
          <div className="space-y-6">
            {inquiries.map(inq => (
              <div key={inq.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-4">
                
                {/* Header */}
                <div className="border-b pb-3 flex justify-between items-center">
                  <h3 className="font-bold text-lg text-gray-900">Property: {inq.property_title}</h3>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Clock size={14} /> {new Date(inq.created_at).toLocaleDateString()}
                  </span>
                </div>

                {/* Tenant's Sent Message */}
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Your Message</p>
                  <div className="bg-gray-50 p-4 rounded-lg text-gray-700 italic border-l-4 border-gray-300">
                    "{inq.message}"
                  </div>
                </div>

                {/* Landlord's Reply */}
                {inq.reply ? (
                  <div>
                    <p className="text-xs font-semibold text-green-600 uppercase tracking-wide mb-1">Landlord's Reply</p>
                    <div className="bg-green-50 p-4 rounded-lg text-green-900 border-l-4 border-green-500 font-medium">
                      "{inq.reply}"
                    </div>
                  </div>
                ) : (
                  <div className="bg-yellow-50 p-4 rounded-lg text-yellow-700 border-l-4 border-yellow-400 text-sm">
                    Waiting for the landlord to reply...
                  </div>
                )}

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}