import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Briefcase, Users, FileText, MessageSquare, 
  TrendingUp, TrendingDown, LogOut, Code2, Settings, 
  CheckCircle, AlertCircle, Eye, XCircle, Search, Download,
  Edit, Trash2, User, Calendar, MapPin
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { contentService, authService, jobService } from '../services/api';
import Inqueries from './inqueries';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Determine active tab from URL
  const getActiveTab = () => {
    const path = location.pathname;
    if (path.includes('/applications')) return 'applications';
    if (path.includes('/jobs')) return 'job-manager';
    if (path.includes('/projects')) return 'projects';
    if (path.includes('/blog')) return 'blog';
    if (path.includes('/services')) return 'services';
    if (path.includes('/inquiries')) return 'inquiries';
    return 'overview';
  };

  const [activeTab, setActiveTab] = useState(getActiveTab());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Stats state
  const [stats, setStats] = useState({
    totalApplications: 0,
    applicationsChange: 12,
    activeJobs: 0,
    jobsChange: 8,
    inquiries: 0,
    inquiriesChange: 15,
    blogPosts: 0,
    postsChange: 10
  });

  // Data state
  const [recentApplications, setRecentApplications] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [inquiries, setInquiries] = useState([]);

  // Blog state
  const [blogs, setBlogs] = useState([]);
  const [blogTitle, setBlogTitle] = useState('');
  const [blogContent, setBlogContent] = useState('');
  const [blogAuthor, setBlogAuthor] = useState('');
  const [editingBlogId, setEditingBlogId] = useState(null);
  const [savingBlog, setSavingBlog] = useState(false);

  // Search/filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Update active tab when location changes
  useEffect(() => {
    setActiveTab(getActiveTab());
  }, [location.pathname]);

  // Fetch data on mount and refresh every minute
  useEffect(() => {
    fetchDashboardData();
    const refreshInterval = setInterval(fetchDashboardData, 60000); // Refresh every minute
    
    return () => clearInterval(refreshInterval); // Cleanup on unmount
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [applications, jobsData, inquiriesData] = await Promise.all([
        jobService.getAllApplications(),
        jobService.getJobs(),
        contentService.getMessages()
      ]);

      // Calculate stats
      const totalApps = applications?.length || 0;
      const lastMonthApps = applications?.filter(app => 
        new Date(app.applied_at) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
      ).length || 0;
      const appsChange = totalApps ? Math.round((lastMonthApps / totalApps) * 100) : 0;

      const activeJobsList = jobsData?.filter(job => job.status === 'active') || [];
      const totalActiveJobs = activeJobsList.length;
      const lastMonthJobs = jobsData?.filter(job => 
        job.status === 'active' && new Date(job.posted_at || job.created_at) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
      ).length || 0;
      const jobsChange = totalActiveJobs ? Math.round((lastMonthJobs / totalActiveJobs) * 100) : 0;

      const totalInquiries = inquiriesData?.length || 0;
      const lastMonthInquiries = inquiriesData?.filter(inquiry => 
        new Date(inquiry.created_at) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
      ).length || 0;
      const inquiriesChange = totalInquiries ? Math.round((lastMonthInquiries / totalInquiries) * 100) : 0;

      setStats({
        totalApplications: totalApps,
        applicationsChange: appsChange,
        activeJobs: totalActiveJobs,
        jobsChange: jobsChange,
        inquiries: totalInquiries,
        inquiriesChange: inquiriesChange,
        inquiriesChange: 0,
        blogPosts: 0,
        postsChange: 0
      });

      setRecentApplications(applications?.slice(0, 4) || []);
      setJobs(activeJobsList.slice(0, 4));
      setInquiries(inquiriesData || []);
      setError('');
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const data = await contentService.getBlogs();
      setBlogs(data || []);
      setStats(prev => ({ ...prev, blogPosts: data?.length || 0 }));
      setError('');
    } catch (err) {
      setError('Failed to load blogs: ' + (err.response?.data?.detail || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleBlogSubmit = async (e) => {
    e.preventDefault();
    if (!blogTitle || !blogContent) return;
    
    setSavingBlog(true);
    setError('');
    
    try {
      if (editingBlogId) {
        await contentService.updateBlog(editingBlogId, { 
          title: blogTitle, 
          content: blogContent,
          author: blogAuthor 
        });
        setSuccess('Blog updated successfully!');
      } else {
        await contentService.createBlog({ 
          title: blogTitle, 
          content: blogContent,
          author: blogAuthor 
        });
        setSuccess('Blog created successfully!');
      }
      
      setBlogTitle('');
      setBlogContent('');
      setBlogAuthor('');
      setEditingBlogId(null);
      await fetchBlogs();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to save blog: ' + (err.response?.data?.detail || err.message));
    } finally {
      setSavingBlog(false);
    }
  };

  const handleEditBlog = (blog) => {
    setEditingBlogId(blog.id);
    setBlogTitle(blog.title || '');
    setBlogContent(blog.content || '');
    setBlogAuthor(blog.author || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteBlog = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog post?')) return;
    
    try {
      await contentService.deleteBlog(id);
      setSuccess('Blog deleted successfully!');
      await fetchBlogs();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to delete blog: ' + (err.response?.data?.detail || err.message));
    }
  };

  const handleLogout = async () => {
    await authService.logout();
    navigate('/login');
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  const StatCard = ({ icon: Icon, label, value, change, color }) => (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-blue-100 hover:shadow-lg transition-all duration-200">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm text-gray-600 font-medium mb-2">{label}</p>
          <h3 className="text-4xl font-bold text-gray-900 mb-3">{value}</h3>
          <div className="flex items-center">
            {change > 0 ? (
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
            )}
            <span className={`text-sm font-semibold ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {change > 0 ? '+' : ''}{change}%
            </span>
            <span className="text-sm text-gray-500 ml-1">from last month</span>
          </div>
        </div>
        <div className={`w-16 h-16 ${color} rounded-xl flex items-center justify-center shadow-lg`}>
          <Icon className="w-8 h-8 text-white" />
        </div>
      </div>
    </div>
  );

  const StatusBadge = ({ status }) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800 border border-yellow-200',
      reviewed: 'bg-blue-100 text-blue-800 border border-blue-200',
      shortlisted: 'bg-green-100 text-green-800 border border-green-200',
      rejected: 'bg-red-100 text-red-800 border border-red-200',
      active: 'bg-green-100 text-green-800 border border-green-200',
      closed: 'bg-gray-100 text-gray-800 border border-gray-200',
      new: 'bg-purple-100 text-purple-800 border border-purple-200',
      responded: 'bg-blue-100 text-blue-800 border border-blue-200'
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || styles.pending}`}>
        {status?.charAt(0).toUpperCase() + status?.slice(1) || 'Pending'}
      </span>
    );
  };

  const OverviewTab = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={Users} 
          label="Total Applications" 
          value={stats.totalApplications} 
          change={stats.applicationsChange}
          color="bg-gradient-to-br from-blue-500 to-blue-600"
        />
        <StatCard 
          icon={Briefcase} 
          label="Active Jobs" 
          value={stats.activeJobs} 
          change={stats.jobsChange}
          color="bg-gradient-to-br from-purple-500 to-purple-600"
        />
        <StatCard 
          icon={MessageSquare} 
          label="New Inquiries" 
          value={stats.inquiries} 
          change={stats.inquiriesChange}
          color="bg-gradient-to-br from-orange-500 to-orange-600"
        />
        <StatCard 
          icon={FileText} 
          label="Blog Posts" 
          value={stats.blogPosts} 
          change={stats.postsChange}
          color="bg-gradient-to-br from-green-500 to-green-600"
        />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Applications */}
        <div className="bg-white rounded-xl shadow-sm border border-blue-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Applications</h3>
          <div className="space-y-3">
            {recentApplications.length > 0 ? (
              recentApplications.map(app => (
                <div key={app.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-white rounded-lg border border-blue-100 hover:shadow-md transition-all">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{app.name}</h4>
                    <p className="text-sm text-gray-600">{app.job_title || app.position}</p>
                    {app.skills && (
                      <div className="flex items-center gap-2 mt-2">
                        {app.skills.slice(0, 2).map((skill, i) => (
                          <span key={i} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <StatusBadge status={app.status} />
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">No recent applications</div>
            )}
          </div>
          <button 
            onClick={() => handleNavigation('/admin/applications')}
            className="w-full mt-4 text-blue-600 hover:text-blue-700 font-semibold text-sm"
          >
            View All Applications →
          </button>
        </div>

        {/* Active Jobs */}
        <div className="bg-white rounded-xl shadow-sm border border-blue-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Active Job Postings</h3>
          <div className="space-y-3">
            {jobs.length > 0 ? (
              jobs.map(job => (
                <div key={job.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-white rounded-lg border border-purple-100 hover:shadow-md transition-all">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{job.title}</h4>
                    <div className="flex items-center gap-3 mt-1">
                      <p className="text-sm text-gray-600 flex items-center">
                        <MapPin className="w-3 h-3 mr-1" />
                        {job.location}
                      </p>
                      <p className="text-sm text-gray-600 flex items-center">
                        <Briefcase className="w-3 h-3 mr-1" />
                        {job.type}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">{job.application_count || job.applications || 0}</p>
                    <p className="text-xs text-gray-500">Applications</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">No active jobs</div>
            )}
          </div>
          <button 
            onClick={() => handleNavigation('/admin/jobs')}
            className="w-full mt-4 text-purple-600 hover:text-purple-700 font-semibold text-sm"
          >
            View All Jobs →
          </button>
        </div>

        {/* Recent Inquiries */}
        <div className="bg-white rounded-xl shadow-sm border border-blue-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">All Inquiries</h3>
          <div className="space-y-3">
            {inquiries.length > 0 ? (
              inquiries.map(inquiry => (
                <div key={inquiry.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-white rounded-lg border border-blue-100 hover:shadow-md transition-all">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{inquiry.name}</h4>
                    <p className="text-sm text-gray-600 mt-1">{inquiry.email}</p>
                    <p className="text-sm text-gray-700 mt-2 line-clamp-2">{inquiry.message}</p>
                  </div>
                  <div>
                    <StatusBadge status={inquiry.status || 'new'} />
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(inquiry.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">No inquiries yet</div>
            )}
          </div>
          <button 
            onClick={() => handleNavigation('/admin/inquiries')}
            className="w-full mt-4 text-blue-600 hover:text-blue-700 font-semibold text-sm"
          >
            Manage All Inquiries →
          </button>
        </div>
      </div>
    </div>
  );

  const BlogTab = () => {
    // Fetch blogs when tab is opened
    useEffect(() => {
      fetchBlogs();
    }, []);

    return (
      <div className="space-y-6">
        {/* Blog Form */}
        <div className="bg-white rounded-xl shadow-sm border border-blue-100 p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            {editingBlogId ? 'Edit Blog Post' : 'Create New Blog Post'}
          </h3>
          <form onSubmit={handleBlogSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Title *</label>
                <input
                  type="text"
                  value={blogTitle}
                  onChange={(e) => setBlogTitle(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter blog title"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Author</label>
                <input
                  type="text"
                  value={blogAuthor}
                  onChange={(e) => setBlogAuthor(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Optional"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Content *</label>
              <textarea
                value={blogContent}
                onChange={(e) => setBlogContent(e.target.value)}
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Write your blog content here..."
                required
              />
            </div>
            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={savingBlog}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all font-semibold disabled:opacity-50"
              >
                {savingBlog ? 'Saving...' : editingBlogId ? 'Update Post' : 'Create Post'}
              </button>
              {editingBlogId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingBlogId(null);
                    setBlogTitle('');
                    setBlogContent('');
                    setBlogAuthor('');
                  }}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-semibold"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Blog Posts Grid */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Published Blog Posts</h3>
          {blogs.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border border-blue-100 p-12 text-center">
              <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No blog posts yet. Create your first post above.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs.map((blog) => (
                <div
                  key={blog.id}
                  className="bg-white rounded-xl shadow-sm border border-blue-100 overflow-hidden hover:shadow-lg hover:border-blue-200 transition-all duration-200"
                >
                  <div className="p-6">
                    <h4 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{blog.title}</h4>
                    <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        <span>{blog.author || 'Anonymous'}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(blog.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{blog.content}</p>
                    
                    <div className="flex items-center justify-end gap-2 pt-4 border-t border-gray-100">
                      <button
                        onClick={() => handleEditBlog(blog)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteBlog(blog.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {activeTab === 'overview' && 'Dashboard Overview'}
          {activeTab === 'blog' && 'Blog Management'}
          {activeTab === 'inquiries' && 'Customer Inquiries'}
        </h1>
        <p className="text-gray-600">
          {activeTab === 'overview' && 'Welcome back! Here\'s what\'s happening with your company.'}
          {activeTab === 'blog' && 'Create, edit, and manage your blog posts'}
          {activeTab === 'inquiries' && 'View and manage customer inquiries'}
        </p>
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

      {/* Content */}
      {activeTab === 'overview' && <OverviewTab />}
      {activeTab === 'blog' && <BlogTab />}
      {activeTab === 'inquiries' && <Inqueries />}
    </div>
  );
}