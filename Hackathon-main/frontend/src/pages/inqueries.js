import React, { useState, useEffect } from 'react';
import { MessageSquare, Mail } from 'lucide-react';
import { contentService } from '../services/api';

export default function Inqueries() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchMessages = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await contentService.getMessages();
      setMessages(data || []);
    } catch (err) {
      console.error('Failed to load messages', err);
      setError(err.response?.data?.detail || err.message || 'Failed to load messages');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  return (
    <div>
      {/* Hero banner similar to Contact page */}
      <div className="relative mb-6">
        <div className="max-w-7xl mx-auto px-4 pt-6 pb-6 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 mb-4">
            <MessageSquare className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-medium text-blue-700">Customer Inquiries</span>
          </div>
          <h2 className="text-3xl font-bold mb-2 text-gray-900">Inquiries</h2>
          <p className="text-sm text-gray-600 max-w-2xl mx-auto">Messages submitted via the contact form. Click an email to reply using your mail client.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
          <MessageSquare className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Customer Inquiries</h2>
          <p className="text-gray-600">Messages submitted via the contact form</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">Loading...</div>
      ) : error ? (
        <div className="text-center py-8 text-red-600">{error}</div>
      ) : messages.length === 0 ? (
        <div className="text-center py-12 text-gray-500">No messages yet.</div>
      ) : (
        <div className="space-y-4">
          {messages.map((m) => (
            <div key={m.id} className="p-4 border rounded-lg">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="font-semibold text-gray-900">{m.name || 'Anonymous'}</div>
                    <div className="text-xs text-gray-500">{m.subject || ''}</div>
                  </div>
                  <div className="text-sm text-gray-600 mt-2 whitespace-pre-wrap">{m.message || m.message_text || m.message}</div>
                </div>
                <div className="text-right">
                  <a href={`mailto:${m.email}`} className="text-blue-600 hover:underline inline-flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    {m.email}
                  </a>
                  <div className="text-xs text-gray-400 mt-2">{m.submitted_at ? new Date(m.submitted_at).toLocaleString() : ''}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      </div>
    </div>
  );
}
