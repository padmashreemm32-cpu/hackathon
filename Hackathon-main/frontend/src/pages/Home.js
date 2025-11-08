import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Menu, X, ChevronRight, Star, ArrowRight, Code, Brain, Cloud, Zap, Sparkles, Shield, Database, Smartphone, TrendingUp, CheckCircle, LogOut } from 'lucide-react';
import { authService } from '../services/api';

const Home = () => {
  const navigate = useNavigate();
  
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [scrollY, setScrollY] = useState(0);

  const phrases = [
    "Smart Automation",
    "AI Solutions",
    "Next-Gen Web Apps",
    "Cloud Innovation",
    "Digital Transformation"
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechVision Inc.",
      image: "https://i.pravatar.cc/150?img=1",
      text: "Mastersolis transformed our business with their cutting-edge AI solutions. The team's expertise and dedication exceeded our expectations.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "CTO, DataFlow Systems",
      image: "https://i.pravatar.cc/150?img=33",
      text: "Outstanding service! Their cloud infrastructure implementation was seamless and has significantly improved our operational efficiency.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Founder, StartupHub",
      image: "https://i.pravatar.cc/150?img=5",
      text: "Working with Mastersolis was a game-changer. Their innovative approach and technical prowess helped us scale rapidly.",
      rating: 5
    }
  ];

  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Web Development",
      description: "Custom web applications built with modern frameworks, optimized for performance and scalability.",
      color: "from-blue-400 to-blue-600",
      bgColor: "bg-blue-50",
      tags: ["React", "Next.js", "Node.js"],
      details: {
        overview: "We create stunning, high-performance web applications tailored to your business needs using cutting-edge technologies.",
        features: [
          "Responsive design for all devices",
          "Modern frameworks (React, Next.js, Vue)",
          "SEO optimization & fast loading",
          "Progressive Web Apps (PWA)",
          "E-commerce solutions",
          "Content Management Systems"
        ],
        technologies: ["React", "Next.js", "Node.js", "TypeScript", "Tailwind CSS"]
      }
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI Integration",
      description: "Intelligent automation and machine learning solutions that drive business growth and efficiency.",
      color: "from-purple-400 to-purple-600",
      bgColor: "bg-purple-50",
      tags: ["TensorFlow", "OpenAI", "Python"],
      details: {
        overview: "Harness the power of artificial intelligence to automate processes, gain insights, and make data-driven decisions.",
        features: [
          "Machine Learning models",
          "Natural Language Processing",
          "Computer Vision solutions",
          "Predictive Analytics",
          "Chatbots & Virtual Assistants",
          "AI-powered automation"
        ],
        technologies: ["TensorFlow", "PyTorch", "OpenAI", "Hugging Face", "Python"]
      }
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and migration services for enhanced reliability and performance.",
      color: "from-cyan-400 to-cyan-600",
      bgColor: "bg-cyan-50",
      tags: ["AWS", "Azure", "Docker"],
      details: {
        overview: "Build robust, scalable infrastructure with our comprehensive cloud services. Migrate, optimize, and secure your applications.",
        features: [
          "Cloud architecture design",
          "AWS, Azure, GCP expertise",
          "DevOps & CI/CD pipelines",
          "Serverless computing",
          "Cloud migration services",
          "Infrastructure as Code"
        ],
        technologies: ["AWS", "Azure", "Docker", "Kubernetes", "Terraform"]
      }
    }
  ];

  const projects = [
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "E-Commerce Platform",
      description: "A scalable multi-vendor marketplace with real-time inventory management and AI-powered recommendations.",
      color: "from-pink-400 to-rose-600",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
      tags: ["React", "Node.js", "MongoDB"],
      stats: { users: "50K+", rating: "4.8", completion: "100%" },
      details: {
        overview: "Built a comprehensive e-commerce platform serving over 50,000 active users with advanced features including AI recommendations, real-time chat, and seamless payment integration.",
        features: [
          "Multi-vendor marketplace",
          "AI-powered product recommendations",
          "Real-time inventory tracking",
          "Secure payment gateway integration",
          "Advanced analytics dashboard",
          "Mobile-responsive design"
        ],
        technologies: ["React", "Node.js", "MongoDB", "Redis", "AWS"]
      }
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Healthcare AI Assistant",
      description: "An intelligent healthcare management system with predictive analytics and patient monitoring.",
      color: "from-emerald-400 to-teal-600",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
      tags: ["Python", "TensorFlow", "React"],
      stats: { users: "10K+", rating: "4.9", completion: "100%" },
      details: {
        overview: "Developed an AI-powered healthcare platform that helps medical professionals with diagnosis assistance, patient monitoring, and predictive health analytics.",
        features: [
          "AI-powered diagnosis assistance",
          "Patient health monitoring",
          "Predictive analytics",
          "Electronic health records",
          "Appointment scheduling",
          "Telemedicine integration"
        ],
        technologies: ["Python", "TensorFlow", "React", "PostgreSQL", "Docker"]
      }
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Financial Analytics Dashboard",
      description: "Real-time financial data visualization and predictive modeling platform for investment firms.",
      color: "from-orange-400 to-amber-600",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      tags: ["React", "D3.js", "Python"],
      stats: { users: "5K+", rating: "4.7", completion: "100%" },
      details: {
        overview: "Created a sophisticated financial analytics platform providing real-time market insights, portfolio tracking, and AI-driven investment recommendations.",
        features: [
          "Real-time market data visualization",
          "Portfolio performance tracking",
          "Predictive market analysis",
          "Risk assessment tools",
          "Automated trading signals",
          "Comprehensive reporting"
        ],
        technologies: ["React", "D3.js", "Python", "Apache Kafka", "PostgreSQL"]
      }
    }
  ];

  useEffect(() => {
    setIsVisible(true);
    
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll);
    
    const phraseInterval = setInterval(() => {
      setCurrentPhrase((prev) => (prev + 1) % phrases.length);
    }, 3000);

    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(phraseInterval);
      clearInterval(testimonialInterval);
    };
  }, []);


  const ServiceModal = ({ service, onClose }) => {
    const [isClosing, setIsClosing] = useState(false);

    useEffect(() => {
      const handleEsc = (e) => {
        if (e.key === 'Escape') handleClose();
      };
      window.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
      return () => {
        window.removeEventListener('keydown', handleEsc);
        document.body.style.overflow = 'unset';
      };
    }, []);

    const handleClose = () => {
      setIsClosing(true);
      setTimeout(() => {
        onClose();
      }, 300);
    };

    if (!service) return null;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fadeIn" onClick={onClose}>
        <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-slideUp" onClick={(e) => e.stopPropagation()}>
          <div className={`bg-gradient-to-br ${service.color} p-10 text-white rounded-t-3xl relative overflow-hidden`}>
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: 'radial-gradient(circle, white 2px, transparent 2px)',
                backgroundSize: '40px 40px'
              }}></div>
            </div>
            
            <div className="relative flex justify-between items-start">
              <div className="flex items-center space-x-5">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center shadow-2xl">
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-4xl font-bold mb-2">{service.title}</h3>
                  <div className="flex gap-2">
                    {service.tags.map((tag, i) => (
                      <span key={i} className="text-xs bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <button onClick={onClose} className="text-white hover:bg-white/20 p-2 rounded-full transition-all hover:rotate-90">
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>
          
          <div className="p-10">
            <div className="mb-8">
              <p className="text-gray-700 text-lg leading-relaxed">{service.details.overview}</p>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-blue-50/30 border-2 border-gray-100 rounded-2xl p-8 mb-8 shadow-sm">
              <h4 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                <Sparkles className="w-6 h-6 mr-3 text-blue-600" />
                What We Offer
              </h4>
              <div className="grid md:grid-cols-2 gap-4">
                {service.details.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start space-x-3 group">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-100 rounded-2xl p-6 mb-8">
              <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <Code className="w-5 h-5 mr-2 text-purple-600" />
                Technologies We Use
              </h4>
              <div className="flex flex-wrap gap-3">
                {service.details.technologies.map((tech, i) => (
                  <span key={i} className="bg-white border border-purple-200 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold shadow-sm hover:shadow-md hover:scale-105 transition-all">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <button className={`flex-1 bg-gradient-to-r ${service.color} text-white py-4 rounded-2xl font-bold hover:shadow-2xl transition-all hover:scale-105 flex items-center justify-center group`}>
                <span>Explore More</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
              </button>
              <button onClick={onClose} className="flex-1 border-2 border-gray-300 text-gray-700 py-4 rounded-2xl font-bold hover:border-gray-400 hover:bg-gray-50 transition-all hover:scale-105">
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ProjectModal = ({ project, onClose }) => {
    useEffect(() => {
      const handleEsc = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleEsc);
      return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    if (!project) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fadeIn" onClick={onClose}>
        <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-slideUp" onClick={(e) => e.stopPropagation()}>
          <div className={`bg-gradient-to-br ${project.color} p-10 text-white rounded-t-3xl relative overflow-hidden`}>
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: 'radial-gradient(circle, white 2px, transparent 2px)',
                backgroundSize: '40px 40px'
              }}></div>
            </div>
            
            <div className="relative flex justify-between items-start">
              <div className="flex items-center space-x-5">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center shadow-2xl">
                  {project.icon}
                </div>
                <div>
                  <h3 className="text-4xl font-bold mb-2">{project.title}</h3>
                  <div className="flex gap-2">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-xs bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <button onClick={onClose} className="text-white hover:bg-white/20 p-2 rounded-full transition-all hover:rotate-90">
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>
          
          <div className="p-10">
            <div className="mb-8">
              {project.image && (
                <img src={project.image} alt={project.title} className="w-full h-64 object-cover rounded-2xl shadow-lg mb-6" />
              )}
              <p className="text-gray-700 text-lg leading-relaxed">{project.details?.overview || ''}</p>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-2xl text-center">
                <div className="text-2xl font-bold text-blue-600">{project.stats.users}</div>
                <div className="text-sm text-gray-600">Active Users</div>
              </div>
              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-4 rounded-2xl text-center">
                <div className="text-2xl font-bold text-yellow-600">{project.stats.rating}</div>
                <div className="text-sm text-gray-600">User Rating</div>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-2xl text-center">
                <div className="text-2xl font-bold text-green-600">{project.stats.completion}</div>
                <div className="text-sm text-gray-600">Completion</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-blue-50/30 border-2 border-gray-100 rounded-2xl p-8 mb-8 shadow-sm">
              <h4 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                <Sparkles className="w-6 h-6 mr-3 text-blue-600" />
                Key Features
              </h4>
              <div className="grid md:grid-cols-2 gap-4">
                {(project.details?.features || []).map((feature, idx) => (
                  <div key={idx} className="flex items-start space-x-3 group">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-100 rounded-2xl p-6 mb-8">
              <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <Code className="w-5 h-5 mr-2 text-purple-600" />
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-3">
                {(project.details?.technologies || []).map((tech, i) => (
                  <span key={i} className="bg-white border border-purple-200 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold shadow-sm hover:shadow-md hover:scale-105 transition-all">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <button className={`flex-1 bg-gradient-to-r ${project.color} text-white py-4 rounded-2xl font-bold hover:shadow-2xl transition-all hover:scale-105 flex items-center justify-center group`}>
                <span>View Case Study</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
              </button>
              <button onClick={onClose} className="flex-1 border-2 border-gray-300 text-gray-700 py-4 rounded-2xl font-bold hover:border-gray-400 hover:bg-gray-50 transition-all hover:scale-105">
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section with Enhanced Banner */}
      <section id="home" className="pt-20 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Enhanced Banner Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/95 via-purple-900/90 to-blue-900/95 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80" 
            alt="Technology Innovation Banner"
            className="w-full h-full object-cover transition-transform duration-100"
            style={{ transform: `translateY(${scrollY * 0.2}px) scale(1.1)` }}
          />
          {/* Animated overlay pattern */}
          <div className="absolute inset-0 z-10 opacity-20">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
              animation: 'slidePattern 30s linear infinite'
            }}></div>
          </div>
          
          {/* Floating orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse z-10"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse z-10" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-20">
          <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-block mb-8 mt-16">
              <span className="bg-white/10 backdrop-blur-md text-white px-8 py-3 rounded-full text-sm font-semibold border border-white/20 shadow-lg">
                ✨ Leading Tech Innovation Since 2020
              </span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight text-white drop-shadow-2xl">
              Empowering Businesses
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 animate-gradient">
                with AI & Innovation
              </span>
            </h1>

            {/* Dynamic AI Text */}
            <div className="h-24 mb-10 flex items-center justify-center">
              <div className="bg-white/10 backdrop-blur-xl shadow-2xl border border-white/20 rounded-3xl px-10 py-5 inline-flex items-center space-x-4 hover:scale-105 transition-transform">
                <div className="relative">
                  <Brain className="w-8 h-8 text-cyan-300 animate-pulse" />
                  <div className="absolute inset-0 bg-cyan-300 blur-xl opacity-50 animate-pulse"></div>
                </div>
                <span className="text-sm text-white/90 font-semibold uppercase tracking-wider">AI-Powered:</span>
                <span className="text-3xl md:text-4xl font-bold text-white transition-all duration-500">
                  {phrases[currentPhrase]}
                </span>
              </div>
            </div>

            <p className="text-xl md:text-2xl text-white/95 mb-12 max-w-4xl mx-auto leading-relaxed drop-shadow-lg font-light">
              Transform your business with cutting-edge technology solutions. We deliver intelligent automation, 
              scalable web applications, and innovative cloud infrastructure.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
              <a href="#services" className="group bg-white text-blue-600 px-10 py-5 rounded-2xl text-lg font-bold hover:shadow-2xl transition-all flex items-center space-x-3 hover:scale-105 shadow-xl">
                <span>Explore Our Services</span>
                <ChevronRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-24 max-w-5xl mx-auto">
              {[
                { value: "150+", label: "Projects Delivered", icon: <TrendingUp className="w-7 h-7" /> },
                { value: "50+", label: "Happy Clients", icon: <Sparkles className="w-7 h-7" /> },
                { value: "98%", label: "Success Rate", icon: <CheckCircle className="w-7 h-7" /> },
                { value: "24/7", label: "Support", icon: <Shield className="w-7 h-7" /> }
              ].map((stat, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 hover:bg-white/20 hover:scale-110 transition-all group shadow-xl">
                  <div className="text-cyan-300 mb-3 flex justify-center group-hover:scale-110 transition-transform">{stat.icon}</div>
                  <div className="text-4xl font-black text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/80 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Enhanced with 3 Cards Per Row */}
      <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-blue-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-block mb-4">
              <span className="bg-blue-100 text-blue-700 px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider">
                What We Do
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black mb-6 text-gray-900">
              Our <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
              Comprehensive technology solutions tailored to your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {services.map((service, idx) => (
              <div 
                key={idx}
                className="group relative bg-white rounded-3xl p-10 transition-all duration-500 transform hover:-translate-y-3 border-2 border-gray-100 cursor-pointer overflow-hidden"
                style={{
                  animation: `float ${3 + idx * 0.5}s ease-in-out infinite`,
                  boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.1)',
                }}
                onMouseEnter={(e) => {
                  const shadowColor = service.color.includes('blue') ? 'rgba(59, 130, 246, 0.4)' 
                    : service.color.includes('purple') ? 'rgba(139, 92, 246, 0.4)'
                    : 'rgba(6, 182, 212, 0.4)';
                  e.currentTarget.style.boxShadow = `0 25px 50px -10px ${shadowColor}`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 10px 30px -5px rgba(0, 0, 0, 0.1)';
                }}
              >
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                
                <div className="relative z-10">
                  <div className={`w-20 h-20 bg-gradient-to-br ${service.color} rounded-3xl flex items-center justify-center mb-8 text-white group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 transition-all">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6 text-base">{service.description}</p>
                  
                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.tags.map((tag, i) => (
                      <span key={i} className="text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full font-semibold border border-gray-200 group-hover:border-gray-300 transition-colors">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <button 
                    onClick={() => setSelectedService(service)}
                    className="flex items-center text-blue-600 font-bold hover:text-purple-600 transition-colors group/btn"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-5 h-5 ml-2 group-hover/btn:translate-x-3 transition-transform" />
                  </button>
                </div>
                
                {/* Decorative corner gradient */}
                <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 rounded-full blur-3xl transition-opacity duration-500`}></div>
              </div>
            ))}
          </div>

          {/* Explore More Services Button */}
          <div className="text-center mt-12">
            <button 
              onClick={() => navigate('/services')}
              className="group inline-flex items-center space-x-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white px-10 py-5 rounded-2xl text-lg font-bold hover:shadow-2xl transition-all hover:scale-105 shadow-xl"
            >
              <span>Explore More Services</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Service Modal */}
      {selectedService && (
        <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} />
      )}

      {/* Projects Section */}
      <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50/50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-block mb-4">
              <span className="bg-purple-100 text-purple-700 px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider">
                Our Work
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black mb-6 text-gray-900">
              Featured <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Projects</span>
            </h2>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
              Discover our latest innovations and success stories
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {projects.map((project, idx) => (
              <div 
                key={idx}
                className="group relative bg-white rounded-3xl overflow-hidden transition-all duration-500 transform hover:-translate-y-3 border-2 border-gray-100 cursor-pointer"
                style={{
                  animation: `float ${3 + idx * 0.5}s ease-in-out infinite`,
                  boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.1)',
                }}
                onMouseEnter={(e) => {
                  const shadowColor = project.color.includes('pink') ? 'rgba(236, 72, 153, 0.4)' 
                    : project.color.includes('emerald') ? 'rgba(16, 185, 129, 0.4)'
                    : 'rgba(251, 146, 60, 0.4)';
                  e.currentTarget.style.boxShadow = `0 25px 50px -10px ${shadowColor}`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 10px 30px -5px rgba(0, 0, 0, 0.1)';
                }}
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20 group-hover:opacity-40 transition-opacity`}></div>
                  <div className={`absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg`}>
                    {project.icon}
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 transition-all">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4 text-base">{project.description}</p>
                  
                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full font-semibold border border-gray-200">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between mb-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <span className="text-gray-500">👥</span>
                      <span className="text-gray-700 font-semibold">{project.stats.users}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="text-yellow-500">⭐</span>
                      <span className="text-gray-700 font-semibold">{project.stats.rating}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="text-green-500">✓</span>
                      <span className="text-gray-700 font-semibold">{project.stats.completion}</span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => setSelectedProject(project)}
                    className="flex items-center text-blue-600 font-bold hover:text-purple-600 transition-colors group/btn"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-5 h-5 ml-2 group-hover/btn:translate-x-3 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Explore More Projects Button */}
          <div className="text-center mt-12">
            <button 
              onClick={() => navigate('/projects')}
              className="group inline-flex items-center space-x-3 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 text-white px-10 py-5 rounded-2xl text-lg font-bold hover:shadow-2xl transition-all hover:scale-105 shadow-xl"
            >
              <span>Explore More Projects</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}

      {/* Testimonials */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50/50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-block mb-4">
              <span className="bg-purple-100 text-purple-700 px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider">
                Testimonials
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black mb-6 text-gray-900">
              What Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Clients Say</span>
            </h2>
            <p className="text-gray-600 text-xl">Trusted by industry leaders worldwide</p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-white to-blue-50/50 shadow-2xl border-2 border-gray-100 rounded-3xl p-12 md:p-16 transition-all duration-500 hover:shadow-3xl">
              <div className="flex flex-col md:flex-row items-center gap-10">
                <div className="relative">
                  <img 
                    src={testimonials[currentTestimonial].image}
                    alt={testimonials[currentTestimonial].name}
                    className="w-32 h-32 rounded-3xl border-4 border-white shadow-2xl"
                  />
                  <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                    <Star className="w-6 h-6 text-white fill-white" />
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <div className="flex justify-center md:justify-start mb-4">
                    {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-xl text-gray-700 mb-6 italic leading-relaxed font-light">
                    "{testimonials[currentTestimonial].text}"
                  </p>
                  <div>
                    <div className="font-black text-2xl text-gray-900 mb-1">{testimonials[currentTestimonial].name}</div>
                    <div className="text-blue-600 font-semibold text-lg">{testimonials[currentTestimonial].role}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Carousel Indicators */}
            <div className="flex justify-center mt-10 space-x-3">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentTestimonial(idx)}
                  className={`h-3 rounded-full transition-all ${
                    idx === currentTestimonial 
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 w-10 shadow-lg' 
                      : 'bg-gray-300 w-3 hover:bg-gray-400 hover:w-6'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Zap className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-black">Mastersolis</h3>
                  <p className="text-xs text-gray-400 font-semibold">Infotech</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Empowering businesses with cutting-edge technology solutions and AI-driven innovation.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Quick Links</h4>
              <div className="space-y-3 text-gray-400 text-sm">
                <a href="#about" className="block hover:text-blue-400 transition-colors hover:translate-x-1 transform">About Us</a>
                <a href="#services" className="block hover:text-blue-400 transition-colors hover:translate-x-1 transform">Services</a>
                <a href="#portfolio" className="block hover:text-blue-400 transition-colors hover:translate-x-1 transform">Portfolio</a>
                <a href="#careers" className="block hover:text-blue-400 transition-colors hover:translate-x-1 transform">Careers</a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Services</h4>
              <div className="space-y-3 text-gray-400 text-sm">
                <a href="#" className="block hover:text-blue-400 transition-colors hover:translate-x-1 transform">Web Development</a>
                <a href="#" className="block hover:text-blue-400 transition-colors hover:translate-x-1 transform">AI Integration</a>
                <a href="#" className="block hover:text-blue-400 transition-colors hover:translate-x-1 transform">Cloud Solutions</a>
                <a href="#" className="block hover:text-blue-400 transition-colors hover:translate-x-1 transform">Consulting</a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Contact</h4>
              <div className="space-y-3 text-gray-400 text-sm">
                <p className="flex items-center space-x-2">
                  <span>📧</span>
                  <span>info@mastersolis.com</span>
                </p>
                <p className="flex items-center space-x-2">
                  <span>📞</span>
                  <span>+1 (555) 123-4567</span>
                </p>
                <div className="flex space-x-3 mt-6">
                  <a href="#" className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-blue-600 hover:to-purple-600 transition-all hover:scale-110">
                    <span className="text-sm font-bold">𝕏</span>
                  </a>
                  <a href="#" className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-blue-600 hover:to-purple-600 transition-all hover:scale-110">
                    <span className="text-sm font-bold">in</span>
                  </a>
                  <a href="#" className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-blue-600 hover:to-purple-600 transition-all hover:scale-110">
                    <span className="text-sm font-bold">f</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              &copy; 2025 Mastersolis Infotech. All rights reserved. | Powered by AI Innovation
            </p>
          </div>
        </div>
      </footer>

      {/* Floating AI Chatbot */}
      <button className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-br from-blue-500 via-purple-600 to-pink-600 text-white rounded-2xl flex items-center justify-center shadow-2xl hover:scale-110 transition-all z-50 group">
        <Brain className="w-8 h-8 animate-pulse group-hover:scale-110 transition-transform" />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
      </button>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes slidePattern {
          0% { transform: translate(0, 0); }
          100% { transform: translate(60px, 60px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(30px) scale(0.95);
          }
          to { 
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.4s ease-out;
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 5s ease infinite;
        }
        
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;