import React, { useEffect, useState } from 'react';
import { contentService } from '../services/api'; // Assuming this path is correct
import { Edit, Trash2, Calendar, User, X, Loader2 } from 'lucide-react'; // Added Loader2 for saving state

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedBlog, setSelectedBlog] = useState(null);

  // Admin state
  const isAdmin = localStorage.getItem('isAdmin') === 'true'; // Ensure isAdmin is correctly set
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false); // State for save/update loading

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await contentService.getBlogs();
      setBlogs(data || []);
    } catch (err) {
      console.error("Failed to fetch blogs:", err);
      setError(err.response?.data?.detail || err.message || 'Failed to load blog posts. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOrUpdate = async (e) => {
    e.preventDefault();
    if (!title || !content) {
      setError("Title and Content are required.");
      return;
    }
    setSaving(true);
    setError('');
    try {
      if (editingId) {
        await contentService.updateBlog(editingId, { title, content, author });
      } else {
        await contentService.createBlog({ title, content, author });
      }
      // Clear form and reset state
      setTitle('');
      setContent('');
      setAuthor('');
      setEditingId(null);
      await fetchBlogs(); // Refresh blogs after save
    } catch (err) {
      console.error("Save failed:", err);
      setError(err.response?.data?.detail || err.message || 'Failed to save blog post. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (blog) => {
    setEditingId(blog.id);
    setTitle(blog.title || '');
    setContent(blog.content || '');
    setAuthor(blog.author || '');
    setError(''); // Clear any previous errors
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to form
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog post? This action cannot be undone.')) {
      return;
    }
    setLoading(true); // Indicate loading while deleting
    setError('');
    try {
      await contentService.deleteBlog(id);
      await fetchBlogs(); // Refresh blogs after delete
    } catch (err) {
      console.error("Delete failed:", err);
      setError(err.response?.data?.detail || err.message || 'Failed to delete blog post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const BlogModal = ({ blog, onClose }) => (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col transform scale-95 animate-zoom-in"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 rounded-t-xl flex justify-between items-center z-10">
          <h2 className="text-3xl font-bold font-serif">{blog.title}</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white hover:bg-opacity-20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Close modal"
          >
            <X className="w-7 h-7" />
          </button>
        </div>

        {/* Modal Meta Info */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-blue-100 px-6 py-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm border-b border-blue-400">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4" />
            <span className="font-medium">{blog.author || 'Anonymous'}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{new Date(blog.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 flex-grow overflow-y-auto custom-scrollbar">
          <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed">
            {blog.content.split('\n').map((paragraph, idx) => ( // Use '\n' for line breaks
              <p key={idx} className="mb-4 first:mt-0 last:mb-0">{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16 relative">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 animate-fade-in-down">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-purple-700">
              Our Blog
            </span>
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto mb-10 animate-fade-in-up">
            Dive into insightful articles, exciting updates, and stories from our team.
          </p>
          <div className="absolute top-0 left-0 w-full h-full -z-1 pointer-events-none opacity-20">
            {/* Abstract background elements */}
            <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
          </div>
        </div>

        {/* Admin Form */}
        {isAdmin && (
          <div className="mb-12 bg-white p-8 rounded-2xl shadow-xl border border-gray-200 animate-slide-in-top">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 font-serif">
              {editingId ? 'Edit Blog Post' : 'Create New Post'}
            </h2>
            <form onSubmit={handleCreateOrUpdate} className="space-y-6">
              <div>
                <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-1">Title</label>
                <input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 transition-all duration-200 p-3"
                  placeholder="Enter a compelling title"
                  required
                />
              </div>
              <div>
                <label htmlFor="author" className="block text-sm font-semibold text-gray-700 mb-1">Author</label>
                <input
                  id="author"
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 transition-all duration-200 p-3"
                  placeholder="Your name (optional)"
                />
              </div>
              <div>
                <label htmlFor="content" className="block text-sm font-semibold text-gray-700 mb-1">Content</label>
                <textarea
                  id="content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={10}
                  className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 transition-all duration-200 p-3"
                  placeholder="Write your blog post content here..."
                  required
                />
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-md hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {saving ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Saving...
                    </>
                  ) : editingId ? 'Update Post' : 'Create Post'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(null);
                      setTitle('');
                      setContent('');
                      setAuthor('');
                      setError(''); // Clear error on cancel
                    }}
                    className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg shadow-sm hover:bg-gray-100 transition-all duration-200"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-8 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg animate-fade-in" role="alert">
            <strong className="font-bold">Error:</strong> {error}
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-20">
            <Loader2 className="animate-spin h-16 w-16 text-blue-600 mx-auto" />
            <p className="mt-6 text-xl text-gray-600">Loading blog posts, please wait...</p>
          </div>
        ) : (
          /* Blog Posts Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.length === 0 ? (
              <div className="col-span-full text-center py-20 text-gray-500 text-xl animate-fade-in">
                No blog posts published yet. Stay tuned!
              </div>
            ) : (
              blogs.map((blog) => (
                <div
                  key={blog.id}
                  className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden transform hover:scale-103 hover:shadow-xl transition-all duration-300 ease-in-out flex flex-col animate-fade-in-up"
                >
                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 line-clamp-2 font-serif">
                      {blog.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-1.5">
                        <User className="w-4 h-4 text-blue-500" />
                        <span className="font-medium">{blog.author || 'Anonymous'}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-purple-500" />
                        <span>{new Date(blog.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-5 line-clamp-3 leading-relaxed flex-grow">
                      {blog.content}
                    </p>

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                      <button
                        onClick={() => setSelectedBlog(blog)}
                        className="text-blue-600 hover:text-blue-800 font-semibold text-base flex items-center gap-1 transition-colors duration-200"
                      >
                        Read More <span aria-hidden="true">→</span>
                      </button>

                      {isAdmin && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEdit(blog)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            aria-label={`Edit ${blog.title}`}
                          >
                            <Edit className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(blog.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500"
                            aria-label={`Delete ${blog.title}`}
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Blog Modal */}
      {selectedBlog && <BlogModal blog={selectedBlog} onClose={() => setSelectedBlog(null)} />}

      {/* Tailwind CSS Custom Styles & Animations */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&family=Montserrat:wght@400;600;700&display=swap');
        
        body {
          font-family: 'Montserrat', sans-serif;
        }
        .font-serif {
          font-family: 'Merriweather', serif;
        }

        /* Custom Scrollbar for Modal */
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #555;
        }

        /* Keyframe Animations */
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInTop {
          from { opacity: 0; transform: translateY(-50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes zoomIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        /* Applying Animations */
        .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        .animate-fade-in-down { animation: fadeInDown 0.7s ease-out forwards; }
        .animate-fade-in-up { animation: fadeInUp 0.7s ease-out forwards; animation-delay: 0.2s; }
        .animate-slide-in-top { animation: slideInTop 0.6s ease-out forwards; }
        .animate-zoom-in { animation: zoomIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
        .animate-blob { animation: blob 7s infinite cubic-bezier(0.6, -0.28, 0.735, 0.045); }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </div>
  );
};

export default Blog;