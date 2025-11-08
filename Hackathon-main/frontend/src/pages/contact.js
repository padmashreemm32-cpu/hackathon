import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, MessageSquare, Linkedin, Instagram, ArrowRight, Headphones, Shield, TrendingUp, Sparkles, Users, Zap, Award } from 'lucide-react';
import { contentService } from '../services/api';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: 'general',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus({
        type: 'error',
        message: 'Please fill in all required fields.'
      });
      return;
    }
    setIsSubmitting(true);
    try {
      // Optionally keep the AI auto-reply generation, but don't block the main request on it.
      let autoReplyContent = null;
      (async () => {
        try {
          // Non-blocking: attempt to generate an auto-reply but ignore failures
          const aiResponse = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              model: 'claude-sonnet-4-20250514',
              max_tokens: 400,
              messages: [{
                role: 'user',
                content: `Generate a short professional auto-reply acknowledging receipt of this contact form. Name: ${formData.name}. Message: ${formData.message}`
              }]
            })
          });
          const aiData = await aiResponse.json();
          autoReplyContent = aiData?.content?.[0]?.text || null;
        } catch (e) {
          // ignore AI errors in production dev environment
          console.warn('AI auto-reply failed (ignored):', e);
        }
      })();

      // Build payload to send to backend
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone || null,
        company: formData.company || null,
        subject: formData.subject || null,
        message: formData.message,
        auto_reply: null // will be filled later if needed
      };

      // Send to backend API (uses axios instance in services/api)
      const response = await contentService.sendContactMessage(payload);
      console.log('Backend response:', response);

      setSubmitStatus({
        type: 'success',
        message: response?.message || 'Thank you for contacting us. Your inquiry has been received.',
        autoReply: autoReplyContent
      });

      setFormData({ name: '', email: '', phone: '', company: '', subject: 'general', message: '' });
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitStatus({ type: 'error', message: error?.response?.data?.detail || 'We apologize for the inconvenience. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const features = [
    { 
      icon: Clock, 
      title: 'Rapid Response', 
      description: 'Get answers within 24 hours from our expert team',
      gradient: 'from-blue-500 to-cyan-500' // Kept as it's blue
    },
    { 
      icon: Shield, 
      title: 'Enterprise Security', 
      description: 'Bank-level encryption protects your data',
      gradient: 'from-blue-500 to-blue-600' // Changed from purple/pink
    },
    { 
      icon: Users, 
      title: 'Dedicated Team', 
      description: 'Personal account manager for your success',
      gradient: 'from-blue-500 to-sky-500' // Changed from orange/red
    },
    { 
      icon: Award, 
      title: 'Industry Leading', 
      description: 'Trusted by 500+ global enterprises',
      gradient: 'from-blue-500 to-blue-600' // Changed from green
    }
  ];

  const stats = [
    { value: '500+', label: 'Enterprise Clients', icon: Users },
    { value: '24/7', label: 'Support Available', icon: Headphones },
    { value: '98%', label: 'Satisfaction Rate', icon: TrendingUp },
    { value: '<1hr', label: 'Avg Response', icon: Zap }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      {/* Hero Section */}
      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 mb-8">
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-medium text-blue-700">Available 24/7</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            Let's Build Something
            <br />
            Amazing Together
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            Connect with our team of experts and transform your vision into reality. 
            We're here to help you succeed.
          </p>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-16">
            {stats.map((stat, idx) => (
              <div key={idx} className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-blue-500/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
                <div className="relative bg-white/70 backdrop-blur-xl border border-gray-200 rounded-2xl p-6 hover:border-blue-300/50 transition-all shadow-sm">
                  <stat.icon className="w-8 h-8 text-blue-500 mb-3 mx-auto" />
                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative bg-white/80 backdrop-blur-xl border border-gray-200 rounded-3xl p-8 md:p-10 shadow-lg">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Send us a Message</h2>
                    <p className="text-sm text-gray-600">We'll get back to you within 24 hours</p>
                  </div>
                </div>

                {submitStatus && (
                  <div className={`mb-8 p-5 rounded-2xl border ${
                    submitStatus.type === 'success' 
                      ? 'bg-green-100 border-green-300' 
                      : 'bg-red-100 border-red-300'
                  }`}>
                    <div className="flex items-start gap-3">
                      {submitStatus.type === 'success' ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      ) : (
                        <Mail className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <p className={`font-semibold text-sm ${
                          submitStatus.type === 'success' ? 'text-green-800' : 'text-red-800'
                        }`}>
                          {submitStatus.message}
                        </p>
                        {submitStatus.autoReply && (
                          <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-green-200">
                            <p className="text-xs text-gray-500 font-semibold mb-2">Auto-Reply Preview:</p>
                            <p className="text-xs text-gray-700 whitespace-pre-wrap leading-relaxed">{submitStatus.autoReply}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-4 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 placeholder:text-gray-400"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        className="w-full px-4 py-4 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 placeholder:text-gray-400"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-4 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 placeholder:text-gray-400"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your Company"
                        className="w-full px-4 py-4 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 placeholder:text-gray-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      How can we help? *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="6"
                      placeholder="Tell us about your project, goals, or any questions you have..."
                      className="w-full px-4 py-4 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none text-gray-900 placeholder:text-gray-400"
                    />
                  </div>

                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="w-full relative group/btn"
                  >
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl blur opacity-50 group-hover/btn:opacity-75 transition duration-200"></div>
                    <div className="relative bg-gradient-to-r from-blue-500 to-blue-600 text-white py-4 rounded-xl font-semibold hover:from-blue-600 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          Send Message
                          <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                        </>
                      )}
                    </div>
                  </button>

                  <p className="text-xs text-gray-500 text-center">
                    🔒 Your information is secure and will never be shared with third parties.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Info Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Contact Information Card */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative bg-white/80 backdrop-blur-xl border border-gray-200 rounded-3xl p-8 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Phone className="w-5 h-5 text-blue-500" />
                  Contact Info
                </h3>
                <div className="space-y-6">
                  {/* Location removed from contact info - map is now placed in the page footer area */}

                  <div className="group/item">
                    <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-100 transition-all">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover/item:scale-110 transition-transform">
                        <Mail className="w-6 h-6 text-blue-500" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm mb-1">Email</h4>
                        <a href="mailto:contact@mastersolis.com" className="text-blue-600 hover:text-blue-700 text-sm transition-colors">
                          contact@mastersolis.com
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="group/item">
                    <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-100 transition-all">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover/item:scale-110 transition-transform">
                        <Phone className="w-6 h-6 text-blue-500" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm mb-1">Phone</h4>
                        <a href="tel:+919876543210" className="text-blue-600 hover:text-blue-700 text-sm transition-colors">
                          +91 98765 43210
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours Card */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative bg-gradient-to-br from-blue-50 to-white backdrop-blur-xl border border-blue-200 rounded-3xl p-8 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <Clock className="w-6 h-6 text-blue-500" />
                  <h3 className="text-xl font-bold text-gray-900">Business Hours</h3>
                </div>
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between items-center pb-4 border-b border-blue-200">
                    <span className="text-gray-600">Monday - Friday</span>
                    <span className="font-semibold text-gray-900">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-blue-200">
                    <span className="text-gray-600">Saturday</span>
                    <span className="font-semibold text-gray-900">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Sunday</span>
                    <span className="font-semibold text-blue-500">Closed</span>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-blue-200">
                  <p className="text-xs text-blue-600 flex items-center gap-2">
                    <Sparkles className="w-3 h-3" />
                    All times in IST (Indian Standard Time)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="relative max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 mb-6">
            <Award className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-medium text-blue-700">Why Choose Us</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Enterprise-Grade Excellence
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Join hundreds of leading companies who trust us with their success
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <div key={idx} className="relative group">
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${feature.gradient} rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-500`}></div>
              <div className="relative bg-white/80 backdrop-blur-xl border border-gray-200 rounded-2xl p-8 hover:border-gray-300 transition-all h-full shadow-lg">
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-3 text-lg">{feature.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Embedded Map (replaces CTA) */}
      <div className="relative max-w-7xl mx-auto px-4 py-12">
        <div className="relative group">
          <div className="relative bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Find Us</h2>
            <p className="text-sm text-gray-600 mb-4">Mastersolis Infotech — Bangalore office. Click the map to open in Google Maps.</p>

            <div className="w-full h-80 rounded-xl overflow-hidden border border-gray-200">
              <iframe
                title="Mastersolis Infotech Location Full"
                src="https://www.google.com/maps?q=Mastersolis+Infotech,+Bangalore&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            <div className="mt-4">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Mastersolis+Infotech+Bangalore"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;