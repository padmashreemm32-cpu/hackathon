import React, { useState, useEffect } from 'react';
import { Search, Filter, ExternalLink, Code, Calendar, Tag, X, Award, TrendingUp, Users, Sparkles, ArrowRight, ChevronRight, Star, CheckCircle2, Zap, Brain, Layers, Clock } from 'lucide-react';
import { contentService } from '../services/api';

const ProjectsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTech, setSelectedTech] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  // Projects from backend
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [projectsError, setProjectsError] = useState('');

  // Admin form state
  const isAdmin = localStorage.getItem('isAdmin') === 'true';
  const [editingId, setEditingId] = useState(null);
  const [formTitle, setFormTitle] = useState('');
  const [formClient, setFormClient] = useState('');
  const [formCategory, setFormCategory] = useState('Web Development');
  const [formIndustry, setFormIndustry] = useState('Technology');
  const [formDescription, setFormDescription] = useState('');
  const [formFullDescription, setFormFullDescription] = useState('');
  const [formTechnologies, setFormTechnologies] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formCompletionDate, setFormCompletionDate] = useState(new Date().toISOString().split('T')[0]);
  const [formFeatured, setFormFeatured] = useState(false);
  const [formRating, setFormRating] = useState(5);
  const [formTestimonial, setFormTestimonial] = useState('');
  const [formOutcomes, setFormOutcomes] = useState('');
  const [formTeamSize, setFormTeamSize] = useState(1);
  const [formDuration, setFormDuration] = useState('1 month');
  const [formTags, setFormTags] = useState('');
  const [savingProject, setSavingProject] = useState(false);

  const fetchProjects = async () => {
    setLoadingProjects(true);
    setProjectsError('');
    try {
      const data = await contentService.getProjects();
      const normalized = (data || []).map(p => ({
        ...p,
        id: p.id || (p._id ? String(p._id) : undefined),
      }));
      setProjects(normalized);
    } catch (err) {
      setProjectsError(err.response?.data?.detail || err.message || 'Failed to load projects');
    } finally {
      setLoadingProjects(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Sample projects for fallback
  const sampleProjects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      client: "RetailCo Inc.",
      category: "Web Development",
      industry: "Retail",
      description: "A comprehensive e-commerce solution with real-time inventory management and AI-powered recommendations.",
      fullDescription: "Built a scalable e-commerce platform serving over 50,000 active users. Integrated advanced features including AI-powered product recommendations, real-time inventory tracking, and seamless payment processing.",
      technologies: ["React", "Node.js", "MongoDB", "Redis", "AWS"],
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
      completionDate: "2024-03-15",
      featured: true,
      rating: 5,
      testimonial: "Outstanding work! The platform exceeded our expectations and has significantly improved our online sales.",
      outcomes: ["50K+ Active Users", "200% Revenue Growth", "99.9% Uptime"],
      teamSize: 8,
      duration: "6 months",
      tags: ["E-commerce", "AI", "Cloud"]
    },
    {
      id: 2,
      title: "Healthcare AI Assistant",
      client: "MediTech Solutions",
      category: "Mobile Development",
      industry: "Healthcare",
      description: "An intelligent healthcare management system with predictive analytics and patient monitoring.",
      fullDescription: "Developed an AI-powered healthcare platform that helps medical professionals with diagnosis assistance, patient monitoring, and predictive health analytics.",
      technologies: ["Python", "TensorFlow", "React Native", "PostgreSQL"],
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
      completionDate: "2024-02-20",
      featured: false,
      rating: 5,
      testimonial: "Revolutionary solution that transformed our patient care approach.",
      outcomes: ["10K+ Patients Served", "40% Faster Diagnosis", "95% Accuracy"],
      teamSize: 6,
      duration: "4 months",
      tags: ["Healthcare", "AI", "Mobile"]
    },
    {
      id: 3,
      title: "Financial Analytics Dashboard",
      client: "FinanceHub Ltd.",
      category: "Enterprise Software",
      industry: "Finance",
      description: "Real-time financial data visualization and predictive modeling platform for investment firms.",
      fullDescription: "Created a sophisticated financial analytics platform providing real-time market insights, portfolio tracking, and AI-driven investment recommendations.",
      technologies: ["React", "D3.js", "Python", "Apache Kafka"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      completionDate: "2024-01-10",
      featured: true,
      rating: 5,
      testimonial: "The analytics dashboard has become an essential tool for our investment decisions.",
      outcomes: ["Real-time Data Processing", "$10M+ Managed Assets", "99.99% Accuracy"],
      teamSize: 5,
      duration: "5 months",
      tags: ["Finance", "Analytics", "Real-time"]
    }
  ];

  const categories = ['All', 'Web Development', 'Mobile Development', 'Enterprise Software', 'IoT & Automation', 'Blockchain'];
  const allTechnologies = ['All', 'React', 'Python', 'Node.js', 'MongoDB', 'Angular', 'Django', 'Vue.js', 'TensorFlow'];

  // Use backend projects if available, otherwise fallback to samples
  const displayProjects = projects.length > 0 ? projects : sampleProjects;

  const filteredProjects = displayProjects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesTech = selectedTech === 'All' || project.technologies.includes(selectedTech);
    
    return matchesSearch && matchesCategory && matchesTech;
  });

  const featuredProjects = displayProjects.filter(p => p.featured);

  // Admin CRUD handlers
  const resetProjectForm = () => {
    setEditingId(null);
    setFormTitle('');
    setFormClient('');
    setFormCategory('Web Development');
    setFormIndustry('Technology');
    setFormDescription('');
    setFormFullDescription('');
    setFormTechnologies('');
    setFormImage('');
    setFormCompletionDate(new Date().toISOString().split('T')[0]);
    setFormFeatured(false);
    setFormRating(5);
    setFormTestimonial('');
    setFormOutcomes('');
    setFormTeamSize(1);
    setFormDuration('1 month');
    setFormTags('');
  };

  const handleEditProject = (project) => {
    setEditingId(project.id);
    setFormTitle(project.title || '');
    setFormClient(project.client || '');
    setFormCategory(project.category || 'Web Development');
    setFormIndustry(project.industry || 'Technology');
    setFormDescription(project.description || '');
    setFormFullDescription(project.fullDescription || project.description || '');
    setFormTechnologies((project.technologies || []).join(', '));
    setFormImage(project.image || '');
    setFormCompletionDate(project.completionDate ? project.completionDate.split('T')[0] : new Date().toISOString().split('T')[0]);
    setFormFeatured(!!project.featured);
    setFormRating(project.rating || 5);
    setFormTestimonial(project.testimonial || '');
    setFormOutcomes((project.outcomes || []).join(', '));
    setFormTeamSize(project.teamSize || 1);
    setFormDuration(project.duration || '1 month');
    setFormTags((project.tags || []).join(', '));
    window.scrollTo({ top: 200, behavior: 'smooth' });
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Delete this project? This action cannot be undone.')) return;
    try {
      await contentService.deleteProject(id);
      await fetchProjects();
    } catch (err) {
      setProjectsError(err.response?.data?.detail || err.message || 'Delete failed');
    }
  };

  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    setSavingProject(true);
    try {
      const payload = {
        title: formTitle,
        client: formClient,
        category: formCategory,
        industry: formIndustry,
        description: formDescription,
        fullDescription: formFullDescription,
        technologies: formTechnologies.split(',').map(s => s.trim()).filter(Boolean),
        image: formImage,
        completionDate: formCompletionDate,
        featured: formFeatured,
        rating: Number(formRating),
        testimonial: formTestimonial,
        outcomes: formOutcomes.split(',').map(s => s.trim()).filter(Boolean),
        teamSize: Number(formTeamSize),
        duration: formDuration,
        tags: formTags.split(',').map(s => s.trim()).filter(Boolean),
      };

      if (editingId) {
        await contentService.updateProject(editingId, payload);
      } else {
        await contentService.createProject(payload);
      }

      resetProjectForm();
      await fetchProjects();
    } catch (err) {
      setProjectsError(err.response?.data?.detail || err.message || 'Save failed');
    } finally {
      setSavingProject(false);
    }
  };

  const ProjectCard = ({ project }) => (
    <div 
      className="group bg-white rounded-3xl overflow-hidden border-2 border-gray-100 hover:border-blue-300 transition-all duration-500 cursor-pointer hover:shadow-2xl"
      onClick={() => setSelectedProject(project)}
    >
      {/* Image Section */}
      <div className="relative h-56 overflow-hidden">
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        
        {project.featured && (
          <div className="absolute top-4 right-4 flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
            <Sparkles className="w-4 h-4" />
            Featured
          </div>
        )}

        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-blue-600">
          {project.category}
        </div>

        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
          <div className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold flex items-center gap-2 transform scale-90 group-hover:scale-100 transition-transform shadow-xl">
            View Details <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 className="text-xl font-bold mb-1">{project.title}</h3>
          <div className="flex items-center gap-2 text-sm opacity-90">
            <Users className="w-3 h-3" />
            <span>{project.client}</span>
          </div>
        </div>
        {isAdmin && (
          <div className="mt-4 flex justify-end gap-3">
            <button
              onClick={(e) => { e.stopPropagation(); handleEditProject(project); }}
              className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              title="Edit Project"
            >
              Edit
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); handleDeleteProject(project.id); }}
              className="px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors flex items-center gap-2 border border-red-100"
              title="Delete Project"
            >
              Delete
            </button>
          </div>
        )}
      </div>
      
      {/* Content Section */}
      <div className="p-6">
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className={`w-4 h-4 ${i < project.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
            />
          ))}
          <span className="ml-2 text-sm font-semibold text-gray-600">{project.rating}.0</span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag, idx) => (
            <span key={idx} className="px-2 py-1 bg-blue-50 text-blue-700 rounded-lg text-xs font-medium border border-blue-100">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.slice(0, 3).map((tech, idx) => (
            <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium">
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-xs font-medium">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>
        
        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-100">
          <div className="text-center">
            <div className="text-lg font-bold text-blue-600">{project.teamSize}</div>
            <div className="text-xs text-gray-500">Team</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-blue-600">{project.duration}</div>
            <div className="text-xs text-gray-500">Duration</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-blue-600">{project.rating}.0</div>
            <div className="text-xs text-gray-500">Rating</div>
          </div>
        </div>
      </div>
    </div>
  );

  const ProjectModal = ({ project, onClose }) => {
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

    return (
      <div 
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md transition-opacity duration-300 ${isClosing ? 'opacity-0' : 'opacity-100'}`}
        onClick={handleClose}
      >
        <div 
          className={`bg-white rounded-3xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto transition-all duration-300 ${isClosing ? 'opacity-0 scale-95 translate-y-4' : 'opacity-100 scale-100 translate-y-0'}`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="relative h-80">
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            
            <button 
              onClick={handleClose}
              className="absolute top-6 right-6 bg-white/90 hover:bg-white p-3 rounded-full shadow-xl transition-all hover:scale-110"
            >
              <X className="w-6 h-6 text-gray-800" />
            </button>

            {project.featured && (
              <div className="absolute top-6 left-6 flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                <Award className="w-4 h-4" />
                Featured Project
              </div>
            )}

            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <div className="flex items-center gap-3 mb-3">
                <span className="px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                  {project.category}
                </span>
                <span className="px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                  {project.industry}
                </span>
              </div>
              <h2 className="text-4xl font-bold mb-2">{project.title}</h2>
              <div className="flex items-center gap-4 text-white/90">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>{project.client}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(project.completionDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</span>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < project.rating ? 'fill-yellow-400 text-yellow-400' : 'text-white/40'}`} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-8">
            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 mb-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
                <div className="flex items-center gap-2 text-blue-600 mb-1">
                  <Users className="w-5 h-5" />
                  <span className="text-sm font-medium">Team</span>
                </div>
                <div className="text-2xl font-bold text-blue-900">{project.teamSize}</div>
                <div className="text-xs text-blue-600">Members</div>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
                <div className="flex items-center gap-2 text-blue-600 mb-1">
                  <Calendar className="w-5 h-5" />
                  <span className="text-sm font-medium">Duration</span>
                </div>
                <div className="text-2xl font-bold text-blue-900">{project.duration}</div>
                <div className="text-xs text-blue-600">Timeline</div>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
                <div className="flex items-center gap-2 text-blue-600 mb-1">
                  <Star className="w-5 h-5" />
                  <span className="text-sm font-medium">Rating</span>
                </div>
                <div className="text-2xl font-bold text-blue-900">{project.rating}.0</div>
                <div className="text-xs text-blue-600">Perfect Score</div>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
                <div className="flex items-center gap-2 text-blue-600 mb-1">
                  <TrendingUp className="w-5 h-5" />
                  <span className="text-sm font-medium">Status</span>
                </div>
                <div className="text-2xl font-bold text-blue-900">100%</div>
                <div className="text-xs text-blue-600">Completed</div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Layers className="w-6 h-6 text-blue-600" />
                Project Overview
              </h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                {project.fullDescription}
              </p>
            </div>

            {/* Technologies */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Code className="w-6 h-6 text-blue-600" />
                Technology Stack
              </h3>
              <div className="flex flex-wrap gap-3">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="px-5 py-3 bg-blue-50 text-blue-700 rounded-xl text-sm font-semibold border border-blue-200 hover:border-blue-400 hover:shadow-md transition-all">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Outcomes */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-blue-600" />
                Key Outcomes & Impact
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {project.outcomes.map((outcome, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-2 border-blue-200 hover:border-blue-400 hover:shadow-lg transition-all group">
                    <CheckCircle2 className="w-8 h-8 text-blue-600 mb-3" />
                    <div className="text-blue-700 font-semibold text-base leading-relaxed">
                      {outcome}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonial */}
            <div className="mb-8 bg-gradient-to-br from-blue-50 to-white p-6 rounded-2xl border-2 border-blue-200">
              <div className="flex items-start gap-4">
                <div className="bg-blue-600 text-white p-3 rounded-full">
                  <Star className="w-6 h-6 fill-white" />
                </div>
                <div className="flex-1">
                  <p className="text-gray-700 italic text-lg mb-2">"{project.testimonial}"</p>
                  <p className="text-blue-700 font-semibold">— {project.client}</p>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Project Tags</h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, idx) => (
                  <span key={idx} className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium border border-blue-200">
                    <Tag className="w-3 h-3 inline mr-1" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-6 border-t-2 border-gray-100">
              <button className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl font-bold hover:shadow-xl transition-all flex items-center justify-center gap-2 group">
                <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                View Live Demo
              </button>
              <button 
                onClick={handleClose}
                className="flex-1 border-2 border-gray-300 text-gray-700 py-4 rounded-xl font-bold hover:border-gray-400 hover:bg-gray-50 transition-all"
              >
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
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-8">
            <span className="bg-blue-100 text-blue-700 px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider border border-blue-200">
              Our Work
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-black mb-6 text-gray-900">
            Featured <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Projects</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            Discover our latest innovations and success stories across various industries
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-12">
            <div className="bg-white/70 backdrop-blur-xl border border-gray-200 rounded-2xl p-6 shadow-sm">
              <div className="text-3xl font-bold text-gray-900 mb-1">{displayProjects.length}+</div>
              <div className="text-sm text-gray-600 font-medium">Projects</div>
            </div>
            <div className="bg-white/70 backdrop-blur-xl border border-gray-200 rounded-2xl p-6 shadow-sm">
              <div className="text-3xl font-bold text-gray-900 mb-1">50+</div>
              <div className="text-sm text-gray-600 font-medium">Clients</div>
            </div>
            <div className="bg-white/70 backdrop-blur-xl border border-gray-200 rounded-2xl p-6 shadow-sm">
              <div className="text-3xl font-bold text-gray-900 mb-1">98%</div>
              <div className="text-sm text-gray-600 font-medium">Success</div>
            </div>
            <div className="bg-white/70 backdrop-blur-xl border border-gray-200 rounded-2xl p-6 shadow-sm">
              <div className="text-3xl font-bold text-gray-900 mb-1">4.9</div>
              <div className="text-sm text-gray-600 font-medium">Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Admin Project Form */}
      {isAdmin && (
        <section className="py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">{editingId ? 'Edit Project' : 'Create New Project'}</h3>
              <form onSubmit={handleProjectSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input value={formTitle} onChange={(e)=>setFormTitle(e.target.value)} placeholder="Project title" className="col-span-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" required />
                <input value={formClient} onChange={(e)=>setFormClient(e.target.value)} placeholder="Client name" className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                <input value={formCategory} onChange={(e)=>setFormCategory(e.target.value)} placeholder="Category" className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                <input value={formIndustry} onChange={(e)=>setFormIndustry(e.target.value)} placeholder="Industry" className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                <input type="date" value={formCompletionDate} onChange={(e)=>setFormCompletionDate(e.target.value)} className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                <input value={formTechnologies} onChange={(e)=>setFormTechnologies(e.target.value)} placeholder="Technologies (comma separated)" className="px-4 py-3 border border-gray-300 rounded-lg col-span-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                <textarea value={formDescription} onChange={(e)=>setFormDescription(e.target.value)} placeholder="Short description" rows={3} className="col-span-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                <textarea value={formFullDescription} onChange={(e)=>setFormFullDescription(e.target.value)} placeholder="Full description" rows={4} className="col-span-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                <input value={formImage} onChange={(e)=>setFormImage(e.target.value)} placeholder="Image URL" className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                <input value={formTags} onChange={(e)=>setFormTags(e.target.value)} placeholder="Tags (comma separated)" className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                <input value={formOutcomes} onChange={(e)=>setFormOutcomes(e.target.value)} placeholder="Outcomes (comma separated)" className="col-span-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                <input type="number" min="1" value={formTeamSize} onChange={(e)=>setFormTeamSize(e.target.value)} placeholder="Team size" className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                <input value={formDuration} onChange={(e)=>setFormDuration(e.target.value)} placeholder="Duration (e.g., 6 months)" className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                <input type="number" min="1" max="5" value={formRating} onChange={(e)=>setFormRating(e.target.value)} placeholder="Rating (1-5)" className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                <textarea value={formTestimonial} onChange={(e)=>setFormTestimonial(e.target.value)} placeholder="Client testimonial" rows={2} className="col-span-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 text-gray-700">
                    <input type="checkbox" checked={formFeatured} onChange={(e)=>setFormFeatured(e.target.checked)} className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                    Featured Project
                  </label>
                </div>
                <div className="flex items-center gap-3 justify-end col-span-2">
                  {editingId && <button type="button" onClick={resetProjectForm} className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">Cancel</button>}
                  <button type="submit" disabled={savingProject} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50">{savingProject ? 'Saving...' : (editingId ? 'Update Project' : 'Create Project')}</button>
                </div>
              </form>
            </div>
          </div>
        </section>
      )}

      {/* Filters */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
            {/* Search */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-3">
                <Filter className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-semibold text-gray-700">Category</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                      selectedCategory === category
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Tech Filter */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Code className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-semibold text-gray-700">Technology</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {allTechnologies.map((tech) => (
                  <button
                    key={tech}
                    onClick={() => setSelectedTech(tech)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                      selectedTech === tech
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {tech}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                {filteredProjects.length === displayProjects.length ? 'All Projects' : 'Filtered Results'}
              </h2>
              <p className="text-gray-600">
                Showing <span className="font-bold text-blue-600">{filteredProjects.length}</span> of {displayProjects.length} projects
              </p>
            </div>
          </div>

          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-2xl border border-gray-200">
              <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-3">No projects found</h3>
              <p className="text-gray-500 mb-6">Try adjusting your filters</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                  setSelectedTech('All');
                }}
                className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </div>
  );
};

export default ProjectsPage;