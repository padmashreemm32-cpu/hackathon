import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Brain, Code2, Cloud, TrendingUp, ArrowRight, MessageCircle, X, Send, CheckCircle2, Award, Users, Target, Zap } from 'lucide-react';
import { contentService } from '../services/api';

export default function MastersolisServices() {
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { type: 'bot', text: 'Hello! How can I assist you today?' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [selectedService, setSelectedService] = useState(null);

  // Local static fallback services (kept for design/demo)
  const services = [
    {
      icon: <Code2 className="w-16 h-16" />,
      title: "Web Development",
      description: "Custom web applications built with modern frameworks, optimized for performance and scalability.",
      color: "from-blue-400 to-blue-600",
      bgColor: "bg-blue-50",
      tags: ["React", "Next.js", "Node.js"],
      features: [
        "Responsive design for all devices",
        "Modern frameworks (React, Next.js, Vue)",
        "SEO optimization & fast loading",
        "Progressive Web Apps (PWA)",
        "E-commerce solutions",
        "Content Management Systems"
      ]
    },
    {
      icon: <Brain className="w-16 h-16" />,
      title: "AI Integration",
      description: "Intelligent automation and machine learning solutions that drive business growth and efficiency.",
      color: "from-purple-400 to-purple-600",
      bgColor: "bg-purple-50",
      tags: ["TensorFlow", "OpenAI", "Python"],
      features: [
        "Machine Learning models",
        "Natural Language Processing",
        "Computer Vision solutions",
        "Predictive Analytics",
        "Chatbots & Virtual Assistants",
        "AI-powered automation"
      ]
    },
    {
      icon: <Cloud className="w-16 h-16" />,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and migration services for enhanced reliability and performance.",
      color: "from-cyan-400 to-cyan-600",
      bgColor: "bg-cyan-50",
      tags: ["AWS", "Azure", "Docker"],
      features: [
        "Cloud architecture design",
        "AWS, Azure, GCP expertise",
        "DevOps & CI/CD pipelines",
        "Serverless computing",
        "Cloud migration services",
        "Infrastructure as Code"
      ]
    },
    {
      icon: <TrendingUp className="w-16 h-16" />,
      title: "Digital Transformation",
      description: "Reimagine your business for the digital age with strategic consulting and implementation.",
      color: "from-purple-600 to-pink-700",
      bgColor: "bg-purple-50",
      tags: ["Strategy", "Innovation", "Automation"],
      features: [
        "Business process optimization",
        "Legacy system modernization",
        "Digital strategy development",
        "Change management",
        "Organizational training",
        "Innovation consulting"
      ]
    }
  ];

  // Services loaded from backend (preferred) and admin state
  const [servicesData, setServicesData] = useState([]);
  const [loadingServices, setLoadingServices] = useState(false);
  const [servicesError, setServicesError] = useState('');

  // Admin form state
  const isAdmin = localStorage.getItem('isAdmin') === 'true';
  const [editingId, setEditingId] = useState(null);
  const [svcTitle, setSvcTitle] = useState('');
  const [svcDescription, setSvcDescription] = useState('');
  const [svcFeatures, setSvcFeatures] = useState(''); // comma separated
  const [svcColor, setSvcColor] = useState('from-blue-600 to-indigo-700');
  const [svcImage, setSvcImage] = useState('');
  const [savingService, setSavingService] = useState(false);

  const fetchServices = async () => {
    setLoadingServices(true);
    setServicesError('');
    try {
      const data = await contentService.getServices();
      const normalized = (data || []).map(s => ({
        ...s,
        id: s.id || (s._id ? String(s._id) : undefined),
        title: s.title || s.name || 'Service',
        description: s.description || '',
        features: Array.isArray(s.features) ? s.features : (s.features ? s.features.split(',').map(x=>x.trim()) : []),
        color: s.color || 'from-blue-600 to-indigo-700',
        image: s.image || '',
        tags: Array.isArray(s.tags) ? s.tags : []
      }));
      setServicesData(normalized);
    } catch (err) {
      console.error('Failed to load services from API', err);
      setServicesError(err.response?.data?.detail || err.message || 'Failed to load services');
    } finally {
      setLoadingServices(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // Admin handlers
  const resetServiceForm = () => {
    setEditingId(null);
    setSvcTitle('');
    setSvcDescription('');
    setSvcFeatures('');
    setSvcColor('from-blue-600 to-indigo-700');
    setSvcImage('');
  };

  const handleEditService = (svc) => {
    setEditingId(svc.id);
    setSvcTitle(svc.title || '');
    setSvcDescription(svc.description || '');
    setSvcFeatures((svc.features || []).join(', '));
    setSvcColor(svc.color || 'from-blue-600 to-indigo-700');
    setSvcImage(svc.image || '');
    window.scrollTo({ top: 200, behavior: 'smooth' });
  };

  const handleDeleteService = async (id) => {
    if (!window.confirm('Delete this service? This action cannot be undone.')) return;
    try {
      await contentService.deleteService(id);
      await fetchServices();
    } catch (err) {
      setServicesError(err.response?.data?.detail || err.message || 'Delete failed');
    }
  };

  const handleServiceSubmit = async (e) => {
    e.preventDefault();
    setSavingService(true);
    try {
      const payload = {
        title: svcTitle,
        description: svcDescription,
        features: svcFeatures.split(',').map(s=>s.trim()).filter(Boolean),
        color: svcColor,
        image: svcImage,
      };
      if (editingId) {
        await contentService.updateService(editingId, payload);
      } else {
        await contentService.createService(payload);
      }
      resetServiceForm();
      await fetchServices();
    } catch (err) {
      setServicesError(err.response?.data?.detail || err.message || 'Save failed');
    } finally {
      setSavingService(false);
    }
  };

  // Merge backend-provided services with the local/default services
  const displayServices = (() => {
    const backend = Array.isArray(servicesData) ? servicesData : [];
    const local = Array.isArray(services) ? services : [];
    const seen = new Set();
    const merged = [];

    // add backend first
    for (const s of backend) {
      const key = (s.title || s.name || s.id || '').toString();
      if (!seen.has(key)) {
        merged.push(s);
        seen.add(key);
      }
    }

    // add local defaults if not present
    for (const s of local) {
      const key = (s.title || s.name || s.id || '').toString();
      if (!seen.has(key)) {
        merged.push(s);
        seen.add(key);
      }
    }

    return merged;
  })();

  const processSteps = [
    { 
      number: '01', 
      title: 'Discovery & Analysis', 
      description: 'Comprehensive assessment of your business objectives, technical requirements, and success metrics',
      icon: <Target className="w-8 h-8" />
    },
    { 
      number: '02', 
      title: 'Strategic Design', 
      description: 'Architecture planning and solution design aligned with industry best practices',
      icon: <Award className="w-8 h-8" />
    },
    { 
      number: '03', 
      title: 'Agile Development', 
      description: 'Iterative development with continuous feedback and quality assurance',
      icon: <Zap className="w-8 h-8" />
    },
    { 
      number: '04', 
      title: 'Deployment', 
      description: 'Seamless integration and rollout with minimal disruption to operations',
      icon: <Cloud className="w-8 h-8" />
    },
    { 
      number: '05', 
      title: 'Support & Optimization', 
      description: 'Ongoing monitoring, maintenance, and continuous improvement',
      icon: <Users className="w-8 h-8" />
    }
  ];

  const technologies = [
    { name: 'Python', category: 'Backend' },
    { name: 'React', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'AWS', category: 'Cloud' },
    { name: 'Azure', category: 'Cloud' },
    { name: 'TensorFlow', category: 'AI/ML' },
    { name: 'Docker', category: 'DevOps' },
    { name: 'Kubernetes', category: 'DevOps' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'MongoDB', category: 'Database' },
    { name: 'TypeScript', category: 'Frontend' },
    { name: 'GraphQL', category: 'API' }
  ];

  const handleChatSend = () => {
    if (chatInput.trim()) {
      setChatMessages([...chatMessages, 
        { type: 'user', text: chatInput },
        { type: 'bot', text: 'Thank you for your inquiry. Our team will provide you with detailed information shortly.' }
      ]);
      setChatInput('');
    }
  };

  // Close modal on ESC
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    if (selectedService) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedService]);

  const ServiceModal = ({ service, onClose }) => (
    <div onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="p-6 border-b">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-2xl font-bold">{service.title}</h3>
              <p className="text-gray-600 mt-2">{service.description}</p>
            </div>
            <button onClick={onClose} className="ml-4 bg-white/90 hover:bg-white p-2 rounded-full shadow"> 
              <X className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {service.image && (
            <div className="mb-6">
              <img src={service.image} alt={service.title} className="w-full h-48 object-cover rounded-lg" />
            </div>
          )}

          <div className="mb-6">
            <h4 className="text-lg font-semibold mb-3">Key Features</h4>
            <div className="space-y-3">
              {(service.features || []).map((f, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="text-gray-700">{f}</div>
                </div>
              ))}
            </div>
          </div>

          {service.tags && service.tags.length > 0 && (
            <div className="mb-6">
              <h4 className="text-lg font-semibold mb-3">Technologies</h4>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((t, i) => (
                  <span key={i} className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium">{t}</span>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end mt-6 pt-6 border-t border-gray-100">
            <button onClick={onClose} className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-xl font-bold hover:shadow-lg transition-all">Close</button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 mb-6">
            <Brain className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-bold text-blue-700 uppercase tracking-wide">Our Services</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
            Transform Your Business
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500">with Intelligent Solutions</span>
          </h1>

          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
            Partner with industry leaders in AI, cloud computing, and digital transformation. We deliver enterprise-grade solutions that drive measurable business outcomes.
          </p>

          <div className="flex items-center justify-center gap-4">
            <Link to="/contact" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">Get in touch</Link>
            <a href="#services" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">Explore services →</a>
          </div>
        </div>
      </div>

      {/* AI Enhancement Badge */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-y border-blue-100 py-4">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-center">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <p className="text-sm font-semibold text-gray-700">
              AI-Enhanced Content: Service descriptions optimized using advanced machine learning
            </p>
          </div>
        </div>
      </div>

      {/* Admin Service Form (only for admins) */}
      {isAdmin && (
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-bold mb-4">{editingId ? 'Edit Service' : 'Create New Service'}</h3>
            <form onSubmit={handleServiceSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input value={svcTitle} onChange={(e)=>setSvcTitle(e.target.value)} placeholder="Service title" className="col-span-2 px-4 py-3 border rounded-lg" required />
              <textarea value={svcDescription} onChange={(e)=>setSvcDescription(e.target.value)} placeholder="Short description" rows={3} className="col-span-2 px-4 py-3 border rounded-lg" />
              <input value={svcFeatures} onChange={(e)=>setSvcFeatures(e.target.value)} placeholder="Features (comma separated)" className="col-span-2 px-4 py-3 border rounded-lg" />
              <input value={svcColor} onChange={(e)=>setSvcColor(e.target.value)} placeholder="Gradient classes (e.g. from-blue-600 to-indigo-700)" className="px-4 py-3 border rounded-lg" />
              <input value={svcImage} onChange={(e)=>setSvcImage(e.target.value)} placeholder="Image URL (optional)" className="px-4 py-3 border rounded-lg" />
              <div className="flex items-center gap-3 justify-end col-span-2">
                {editingId && <button type="button" onClick={resetServiceForm} className="px-4 py-2 border rounded-lg">Cancel</button>}
                <button type="submit" disabled={savingService} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">{savingService ? 'Saving...' : (editingId ? 'Update Service' : 'Create Service')}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Main Services Section */}
      <section id="services" className="py-24 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Comprehensive Technology Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              End-to-end solutions designed to accelerate innovation and deliver competitive advantage 
              across your entire technology ecosystem
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayServices.map((service, idx) => (
              <div key={service.id || idx} className="group relative bg-white border-2 border-gray-200 hover:border-blue-600 rounded-xl transition-all duration-300 overflow-hidden hover:shadow-xl">
                <div className={`absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${service.color}`}></div>
                <div className="p-8">
                  <div className="text-blue-600 mb-6 transform group-hover:scale-110 transition-transform duration-300">
                    {service.image ? (
                      <img src={service.image} alt={service.title} className="w-16 h-16 object-cover rounded-md" />
                    ) : (
                      service.icon
                    )}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 text-base mb-6 leading-relaxed line-clamp-3">{service.description}</p>
                  
                  {service.tags && service.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                      {service.tags.slice(0, 3).map((tag, i) => (
                        <span key={i} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <button 
                      onClick={(e)=>{ e.stopPropagation(); setSelectedService(service); }} 
                      className="text-blue-600 font-semibold hover:text-blue-800 inline-flex items-center group/btn transition-colors"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2 transform group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                    {isAdmin && (
                      <div className="flex gap-2">
                        <button onClick={(e)=>{ e.stopPropagation(); handleEditService(service); }} className="px-3 py-1 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors">Edit</button>
                        <button onClick={(e)=>{ e.stopPropagation(); handleDeleteService(service.id); }} className="px-3 py-1 bg-red-50 text-red-600 text-sm rounded-lg hover:bg-red-100 transition-colors border border-red-100">Delete</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      {selectedService && (
        <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} />
      )}

      {/* Process Section */}
      <section className="bg-gradient-to-br from-gray-50 to-blue-50 py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Our Proven Methodology</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A systematic, results-driven approach refined through hundreds of successful enterprise deployments
            </p>
          </div>
          
          <div className="grid md:grid-cols-5 gap-6">
            {processSteps.map((step, idx) => (
              <div key={idx} className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="text-blue-600 mb-4">
                  {step.icon}
                </div>
                <div className="text-4xl font-bold text-blue-600 mb-3">{step.number}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-24 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Enterprise Technology Stack</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Leveraging the most advanced and reliable technologies trusted by Fortune 500 companies
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {technologies.map((tech, idx) => (
              <div key={idx} className="bg-white border-2 border-gray-200 hover:border-blue-600 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300">
                <div className="text-2xl font-bold text-gray-900 mb-2">{tech.name}</div>
                <div className="text-sm text-gray-500 font-medium uppercase tracking-wide">{tech.category}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chatbot Widget */}
      <div className="fixed bottom-8 right-8 z-50">
        {chatOpen ? (
          <div className="bg-white border-2 border-gray-300 shadow-2xl rounded-2xl w-96 h-[550px] flex flex-col">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-5 rounded-t-2xl flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">AI Assistant</h4>
                  <p className="text-xs opacity-90">Available 24/7</p>
                </div>
              </div>
              <button onClick={() => setChatOpen(false)} className="hover:bg-white/20 p-2 rounded-lg transition">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-gray-50">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] px-5 py-3 rounded-xl ${
                    msg.type === 'user' 
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white' 
                      : 'bg-white border-2 border-gray-200 text-gray-800'
                  }`}>
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-5 border-t-2 border-gray-200 bg-white rounded-b-2xl">
              <div className="flex space-x-3">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleChatSend()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none"
                />
                <button 
                  onClick={handleChatSend}
                  className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-5 py-3 rounded-lg hover:shadow-lg transition-all"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <button 
            onClick={() => setChatOpen(true)}
            className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-5 rounded-full shadow-2xl hover:shadow-3xl transition-all hover:scale-110"
          >
            <MessageCircle className="w-7 h-7" />
          </button>
        )}
      </div>
    </div>
  );
}