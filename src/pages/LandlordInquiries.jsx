import { useState, useEffect } from 'react';
import axios from 'axios';
import { getToken } from '../utils/auth';
import { Link } from 'react-router-dom';
import { MessageSquare, Phone, Mail, ArrowLeft, Send } from 'lucide-react';
import toast from 'react-hot-toast';

export default function LandlordInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [replyText, setReplyText] = useState({}); // Stores text for each specific inquiry ID
  const [sending, setSending] = useState(false);

  const fetchInquiries = () => {
    axios.get('http://127.0.0.1:8000/my-inquiries', {
      headers: { Authorization: `Bearer ${getToken()}` }
    })
      .then(res => setInquiries(res.data))
      .catch(err => toast.error('Failed to load messages'));
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleReply = async (inquiryId) => {
    if (!replyText[inquiryId] || replyText[inquiryId].trim() === '') {
      toast.error('Please type a reply first');
      return;
    }

    setSending(true);
    try {
      await axios.post(`http://127.0.0.1:8000/inquiries/${inquiryId}/reply`, 
        { reply: replyText[inquiryId] },
        { headers: { Authorization: `Bearer ${getToken()}` } }
      );
      toast.success('Reply sent!');
      setReplyText({ ...replyText, [inquiryId]: '' }); // Clear the box
      fetchInquiries(); // Refresh the list to show the sent reply
    } catch (err) {
      toast.error('Failed to send reply');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <Link to="/dashboard" className="flex items-center gap-2 text-blue-600 hover:underline mb-6">
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
          <MessageSquare className="text-blue-600" size={32} /> Tenant Inquiries
        </h1>

        {inquiries.length === 0 ? (
          <div className="bg-white p-8 rounded-xl text-center text-gray-500 shadow-sm">
            You have no messages from tenants yet.
          </div>
        ) : (
          <div className="space-y-6">
            {inquiries.map(inq => (
              <div key={inq.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-6">
                
                {/* Header & Tenant Info */}
                <div className="flex flex-col md:flex-row justify-between gap-4 border-b pb-4">
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">{inq.tenant_name}</h3>
                    <p className="text-sm text-gray-500">Interested in: <span className="font-medium text-blue-600">{inq.property_title}</span></p>
                  </div>
                  <div className="flex gap-4 text-sm">
                    <a href={`tel:${inq.tenant_phone}`} className="flex items-center gap-1 text-gray-600 hover:text-blue-600">
                      <Phone size={16} /> {inq.tenant_phone}
                    </a>
                    <a href={`mailto:${inq.tenant_email}`} className="flex items-center gap-1 text-gray-600 hover:text-blue-600">
                      <Mail size={16} /> Email
                    </a>
                  </div>
                </div>

                {/* The Original Message */}
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Tenant Message</p>
                  <div className="bg-gray-50 p-4 rounded-lg text-gray-700 italic border-l-4 border-gray-300">
                    "{inq.message}"
                  </div>
                </div>

                {/* The Reply Section */}
                {inq.reply ? (
                  <div>
                    <p className="text-xs font-semibold text-blue-500 uppercase tracking-wide mb-1">Your Reply</p>
                    <div className="bg-blue-50 p-4 rounded-lg text-blue-900 border-l-4 border-blue-500">
                      "{inq.reply}"
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Type your reply to the tenant..."
                      className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                      value={replyText[inq.id] || ''}
                      onChange={(e) => setReplyText({ ...replyText, [inq.id]: e.target.value })}
                    />
                    <button 
                      onClick={() => handleReply(inq.id)}
                      disabled={sending}
                      className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                      <Send size={18} /> Reply
                    </button>
                  </div>
                )}

                <p className="text-xs text-gray-400">Received: {new Date(inq.created_at).toLocaleString()}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}