import React, { useState, useEffect } from 'react';
import {
  Briefcase, Plus, Edit, Trash2, Eye, MapPin, Calendar,
  DollarSign, Users, X, Save, AlertCircle, CheckCircle,
  LayoutDashboard, FileText, MessageSquare, 
  Code2, Settings, LogOut, Search, Filter, TrendingUp
} from 'lucide-react';
import { jobService } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function AdminJobsManagement() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [viewingApplications, setViewingApplications] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const [formData, setFormData] = useState({
    title: '',
    department: '',
    location: '',
    type: 'Full-time',
    description: '',
    requirements: [''],
    responsibilities: [''],
    skills: [''],
    salary_range: '',
    experience_level: 'Mid',
    status: 'active'
  });

  useEffect(() => {
    fetchJobs();
    fetchApplications();
  }, []);

  const fetchJobs = async () => {
    try {
      const data = await jobService.getAdminJobs();
      setJobs(data);
    } catch (err) {
      setError('Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };

  const fetchApplications = async () => {
    try {
      const data = await jobService.getAllApplications();
      setApplications(data);
    } catch (err) {
      console.error('Failed to fetch applications');
    }
  };

  const handleOpenModal = (job = null) => {
    if (job) {
      setEditingJob(job.id);
      setFormData({
        title: job.title,
        department: job.department,
        location: job.location,
        type: job.type,
        description: job.description,
        requirements: job.requirements || [''],
        responsibilities: job.responsibilities || [''],
        skills: job.skills || [''],
        salary_range: job.salary_range || '',
        experience_level: job.experience_level,
        status: job.status
      });
    } else {
      setEditingJob(null);
      setFormData({
        title: '',
        department: '',
        location: '',
        type: 'Full-time',
        description: '',
        requirements: [''],
        responsibilities: [''],
        skills: [''],
        salary_range: '',
        experience_level: 'Mid',
        status: 'active'
      });
    }
    setShowModal(true);
    setError('');
    setSuccess('');
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingJob(null);
  };

  const handleArrayFieldChange = (field, index, value) => {
    const newArray = [...formData[field]];
    newArray[index] = value;
    setFormData({ ...formData, [field]: newArray });
  };

  const addArrayField = (field) => {
    setFormData({ ...formData, [field]: [...formData[field], ''] });
  };

  const removeArrayField = (field, index) => {
    const newArray = formData[field].filter((_, i) => i !== index);
    setFormData({ ...formData, [field]: newArray.length ? newArray : [''] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const cleanedData = {
      ...formData,
      requirements: formData.requirements.filter(r => r.trim()),
      responsibilities: formData.responsibilities.filter(r => r.trim()),
      skills: formData.skills.filter(s => s.trim())
    };

    try {
      if (editingJob) {
        await jobService.updateJob(editingJob, cleanedData);
        setSuccess('Job updated successfully!');
      } else {
        await jobService.createJob(cleanedData);
        setSuccess('Job created successfully!');
      }
      fetchJobs();
      setTimeout(() => {
        handleCloseModal();
        setSuccess('');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to save job');
    }
  };

  const handleDelete = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job?')) return;

    try {
      await jobService.deleteJob(jobId);
      setSuccess('Job deleted successfully!');
      fetchJobs();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to delete job');
    }
  };

  const handleUpdateApplicationStatus = async (appId, status) => {
    try {
      await jobService.updateApplicationStatus(appId, status);
      fetchApplications();
      setSuccess('Application status updated!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to update status');
    }
  };

  const handleDownloadResume = async (appId, filename) => {
    try {
      const data = await jobService.downloadResume(appId);
      const link = document.createElement('a');
      link.href = `data:application/pdf;base64,${data.data}`;
      link.download = filename;
      link.click();
    } catch (err) {
      setError('Failed to download resume');
    }
  };

  const handleLogout = async () => {
    await authService.logout();
    navigate('/login');
  };

  const StatusBadge = ({ status }) => {
    const styles = {
      active: 'bg-green-100 text-green-800 border border-green-200',
      closed: 'bg-gray-100 text-gray-800 border border-gray-200',
      draft: 'bg-yellow-100 text-yellow-800 border border-yellow-200',
      pending: 'bg-blue-100 text-blue-800 border border-blue-200',
      shortlisted: 'bg-purple-100 text-purple-800 border border-purple-200',
      reviewed: 'bg-indigo-100 text-indigo-800 border border-indigo-200',
      rejected: 'bg-red-100 text-red-800 border border-red-200'
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || 'bg-gray-100 text-gray-800'}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const sidebarLinks = [
    { icon: LayoutDashboard, label: 'Overview', path: '/admin/dashboard' },
    { icon: Users, label: 'Applications', path: '/admin/applications' },
    { icon: Briefcase, label: 'Job Manager', path: '/admin/jobs', active: true },
    { icon: Code2, label: 'Projects', path: '/admin/projects' },
    { icon: FileText, label: 'Blog Posts', path: '/admin/blog' },
    { icon: Settings, label: 'Services', path: '/admin/services' },
    { icon: MessageSquare, label: 'Inquiries', path: '/admin/inquiries' },
  ];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || job.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading jobs...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto px-8 py-8">
          {/* Header Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-blue-100 p-8 mb-8">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Job Management</h1>
                <p className="text-gray-600">Create and manage job postings, review applications, and track hiring progress.</p>
              </div>
              <button
                onClick={() => handleOpenModal()}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center gap-2 font-medium"
              >
                <Plus className="w-5 h-5" />
                New Job Posting
              </button>
            </div>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-blue-100 font-medium">Total Jobs</h3>
                  <Briefcase className="w-8 h-8 opacity-80" />
                </div>
                <p className="text-4xl font-bold">{jobs.length}</p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-green-100 font-medium">Active Jobs</h3>
                  <TrendingUp className="w-8 h-8 opacity-80" />
                </div>
                <p className="text-4xl font-bold">
                  {jobs.filter(job => job.status === 'active').length}
                </p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-purple-100 font-medium">Total Applications</h3>
                  <Users className="w-8 h-8 opacity-80" />
                </div>
                <p className="text-4xl font-bold">{applications.length}</p>
              </div>
            </div>
          </div>

          {/* Filters Section */}
          <div className="bg-white rounded-xl shadow-sm border border-blue-100 p-6 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search jobs by title or department..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-gray-500" />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="closed">Closed</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>
          </div>

          {/* Success/Error Messages */}
          {success && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3 text-green-800 shadow-sm">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">{success}</span>
            </div>
          )}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 text-red-800 shadow-sm">
              <AlertCircle className="w-5 h-5" />
              <span className="font-medium">{error}</span>
            </div>
          )}

          {/* Jobs Grid */}
          {filteredJobs.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
              {filteredJobs.map(job => (
                <div key={job.id} className="bg-white rounded-xl shadow-sm border border-blue-100 p-6 hover:shadow-lg hover:border-blue-200 transition-all duration-200">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{job.title}</h3>
                      <p className="text-sm text-blue-600 font-medium">{job.department}</p>
                    </div>
                    <StatusBadge status={job.status} />
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="w-4 h-4 mr-2 text-blue-500" />
                      {job.location}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Briefcase className="w-4 h-4 mr-2 text-blue-500" />
                      {job.type} • {job.experience_level}
                    </div>
                    {job.salary_range && (
                      <div className="flex items-center text-sm text-gray-600">
                        <DollarSign className="w-4 h-4 mr-2 text-blue-500" />
                        {job.salary_range}
                      </div>
                    )}
                  </div>

                  <p className="text-sm text-gray-700 mb-4 line-clamp-2">{job.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.skills?.slice(0, 3).map((skill, i) => (
                      <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 text-xs rounded-full font-medium border border-blue-200">
                        {skill}
                      </span>
                    ))}
                    {job.skills?.length > 3 && (
                      <span className="px-3 py-1 bg-gray-50 text-gray-700 text-xs rounded-full font-medium border border-gray-200">
                        +{job.skills.length - 3} more
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <Users className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{job.application_count || 0}</p>
                        <p className="text-xs text-gray-500">Applications</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setViewingApplications(job)}
                        className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                        title="View Applications"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleOpenModal(job)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(job.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-blue-100">
              <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-10 h-10 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No jobs found</h3>
              <p className="text-gray-600 mb-6">
                {searchTerm || filterStatus !== 'all' 
                  ? 'Try adjusting your search or filters' 
                  : 'Create your first job posting to get started'}
              </p>
              {!searchTerm && filterStatus === 'all' && (
                <button
                  onClick={() => handleOpenModal()}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:shadow-lg transition-all inline-flex items-center gap-2 font-medium"
                >
                  <Plus className="w-5 h-5" />
                  Create Job Posting
                </button>
              )}
            </div>
          )}

          {/* Job Form Modal */}
          {showModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
                <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-5 flex justify-between items-center rounded-t-2xl">
                  <div>
                    <h2 className="text-2xl font-bold">
                      {editingJob ? 'Edit Job Posting' : 'Create New Job Posting'}
                    </h2>
                    <p className="text-blue-100 text-sm mt-1">Fill in the details below</p>
                  </div>
                  <button onClick={handleCloseModal} className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Job Title *</label>
                      <input
                        type="text"
                        required
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="e.g. Senior Frontend Developer"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Department *</label>
                      <input
                        type="text"
                        required
                        value={formData.department}
                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="e.g. Engineering"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Location *</label>
                      <input
                        type="text"
                        required
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="e.g. Chennai, India"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Job Type *</label>
                      <select
                        required
                        value={formData.type}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Contract">Contract</option>
                        <option value="Internship">Internship</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Experience Level *</label>
                      <select
                        required
                        value={formData.experience_level}
                        onChange={(e) => setFormData({ ...formData, experience_level: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="Entry">Entry</option>
                        <option value="Mid">Mid</option>
                        <option value="Senior">Senior</option>
                        <option value="Lead">Lead</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Status *</label>
                      <select
                        required
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="active">Active</option>
                        <option value="closed">Closed</option>
                        <option value="draft">Draft</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Salary Range</label>
                    <input
                      type="text"
                      placeholder="e.g. $80,000 - $120,000"
                      value={formData.salary_range}
                      onChange={(e) => setFormData({ ...formData, salary_range: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Job Description *</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Describe the role and what you're looking for..."
                    />
                  </div>

                  {/* Requirements */}
                  <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                    <label className="block text-sm font-semibold text-gray-700 mb-3">Requirements</label>
                    {formData.requirements.map((req, index) => (
                      <div key={index} className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={req}
                          onChange={(e) => handleArrayFieldChange('requirements', index, e.target.value)}
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                          placeholder="e.g. 3+ years experience with React"
                        />
                        <button
                          type="button"
                          onClick={() => removeArrayField('requirements', index)}
                          className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => addArrayField('requirements')}
                      className="text-blue-600 hover:text-blue-700 text-sm font-semibold flex items-center gap-1 mt-2"
                    >
                      <Plus className="w-4 h-4" />
                      Add Requirement
                    </button>
                  </div>

                  {/* Responsibilities */}
                  <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                    <label className="block text-sm font-semibold text-gray-700 mb-3">Responsibilities</label>
                    {formData.responsibilities.map((resp, index) => (
                      <div key={index} className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={resp}
                          onChange={(e) => handleArrayFieldChange('responsibilities', index, e.target.value)}
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                          placeholder="e.g. Design and implement new features"
                        />
                        <button
                          type="button"
                          onClick={() => removeArrayField('responsibilities', index)}
                          className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => addArrayField('responsibilities')}
                      className="text-blue-600 hover:text-blue-700 text-sm font-semibold flex items-center gap-1 mt-2"
                    >
                      <Plus className="w-4 h-4" />
                      Add Responsibility
                    </button>
                  </div>

                  {/* Skills */}
                  <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                    <label className="block text-sm font-semibold text-gray-700 mb-3">Skills</label>
                    {formData.skills.map((skill, index) => (
                      <div key={index} className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={skill}
                          onChange={(e) => handleArrayFieldChange('skills', index, e.target.value)}
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                          placeholder="e.g. React"
                        />
                        <button
                          type="button"
                          onClick={() => removeArrayField('skills', index)}
                          className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => addArrayField('skills')}
                      className="text-blue-600 hover:text-blue-700 text-sm font-semibold flex items-center gap-1 mt-2"
                    >
                      <Plus className="w-4 h-4" />
                      Add Skill
                    </button>
                  </div>

                  <div className="flex gap-4 pt-6 border-t border-gray-200">
                    <button
                      type="submit"
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2 font-semibold"
                    >
                      <Save className="w-5 h-5" />
                      {editingJob ? 'Update Job' : 'Create Job'}
                    </button>
                    <button
                      type="button"
                      onClick={handleCloseModal}
                      className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Applications Modal */}
          {viewingApplications && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
                <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 py-5 flex justify-between items-center rounded-t-2xl">
                  <div>
                    <h2 className="text-2xl font-bold">Applications</h2>
                    <p className="text-purple-100 text-sm mt-1">{viewingApplications.title}</p>
                  </div>
                  <button onClick={() => setViewingApplications(null)} className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="p-6">
                  {applications.filter(app => app.job_id === viewingApplications.id).length === 0 ? (
                    <div className="text-center py-16">
                      <div className="w-20 h-20 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Users className="w-10 h-10 text-purple-500" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">No applications yet</h3>
                      <p className="text-gray-600">Applications will appear here once candidates apply for this position.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {applications
                        .filter(app => app.job_id === viewingApplications.id)
                        .map(app => (
                          <div key={app.id} className="border-2 border-gray-200 rounded-xl p-6 hover:shadow-md hover:border-blue-200 transition-all duration-200">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h4 className="text-lg font-bold text-gray-900">{app.name}</h4>
                                <p className="text-sm text-gray-600 mt-1">{app.email}</p>
                                <p className="text-sm text-gray-600">{app.phone}</p>
                              </div>
                              <StatusBadge status={app.status} />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                              <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
                                <p className="text-xs text-blue-600 font-semibold mb-1">Experience</p>
                                <p className="text-sm text-gray-900 font-medium">{app.experience}</p>
                              </div>
                              {app.linkedin_url && (
                                <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
                                  <p className="text-xs text-blue-600 font-semibold mb-1">LinkedIn</p>
                                  <a href={app.linkedin_url} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline font-medium truncate block">
                                    View Profile
                                  </a>
                                </div>
                              )}
                              {app.portfolio_url && (
                                <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
                                  <p className="text-xs text-blue-600 font-semibold mb-1">Portfolio</p>
                                  <a href={app.portfolio_url} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline font-medium truncate block">
                                    View Portfolio
                                  </a>
                                </div>
                              )}
                            </div>

                            {app.cover_letter && (
                              <div className="mb-4 bg-gray-50 rounded-lg p-4 border border-gray-200">
                                <p className="text-xs text-gray-600 font-semibold mb-2">Cover Letter</p>
                                <p className="text-sm text-gray-700">{app.cover_letter}</p>
                              </div>
                            )}

                            <div className="flex gap-3 pt-4 border-t border-gray-200">
                              <button
                                onClick={() => handleDownloadResume(app.id, app.resume_filename)}
                                className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg transition-all font-medium text-sm"
                              >
                                Download Resume
                              </button>
                              <select
                                value={app.status}
                                onChange={(e) => handleUpdateApplicationStatus(app.id, e.target.value)}
                                className="px-4 py-2.5 border-2 border-gray-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              >
                                <option value="pending">Pending</option>
                                <option value="reviewed">Reviewed</option>
                                <option value="shortlisted">Shortlisted</option>
                                <option value="rejected">Rejected</option>
                              </select>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}