import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import AboutPage from './pages/about';
import ContactPage from './pages/contact';
import ProjectsPage from './pages/project';
import MastersolisServices from './pages/service';
import Blog from './pages/blog';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import Navbar from './components/Navbar';
import AdminJobsManagement from './pages/AdminJobsManagement';
import AdminApplications from './pages/AdminApplications';
import CareersPage from './pages/carrerpage';
import Inqueries from './pages/inqueries';
import './App.css';

// Admin Sidebar Component
function AdminSidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const handleLogout = async () => {
    localStorage.removeItem('token');
    localStorage.removeItem('isAdmin');
    navigate('/login');
  };

  const menuItems = [
    { path: '/admin/dashboard', icon: '📊', label: 'Overview' },
    { path: '/admin/applications', icon: '👥', label: 'Applications' },
    { path: '/admin/jobs', icon: '💼', label: 'Job Manager' },
    { path: '/admin/projects', icon: '💻', label: 'Projects' },
    { path: '/admin/blog', icon: '📝', label: 'Blog Posts' },
    { path: '/admin/services', icon: '⚙️', label: 'Services' },
    { path: '/admin/inquiries', icon: '💬', label: 'Inquiries' }
  ];

  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-blue-600 to-blue-800 text-white shadow-xl z-50">
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-1">Mastersolis</h1>
          <p className="text-blue-200 text-sm">Admin Dashboard</p>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-left ${
                location.pathname === item.path
                  ? 'bg-white/20 text-white'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="absolute bottom-0 w-64 p-6 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 p-3 rounded-lg text-blue-100 hover:bg-white/10 hover:text-white w-full transition-all duration-200"
        >
          <span className="text-xl">🚪</span>
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}

// Admin Layout Wrapper
function AdminLayoutWrapper({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <AdminSidebar />
      <div className="ml-64 p-8">
        {children}
      </div>
    </div>
  );
}

function AppRoutesNavbarPlaceholder() {
  const location = useLocation();
  // Hide navbar on the public auth pages and any admin routes
  const hideNavbarOn = ['/login', '/register'];
  const isAdminRoute = location.pathname.startsWith('/admin');
  const showNavbar = !hideNavbarOn.includes(location.pathname) && !isAdminRoute;
  return showNavbar ? <Navbar /> : null;
}

function App() {
  return (
    <Router>
      {/* Navbar hidden on /login and /register */}
      <AppRoutesNavbarPlaceholder />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        {/* Protected routes - require authentication */}
        <Route path="/about" element={<ProtectedRoute><AboutPage /></ProtectedRoute>} />
        <Route path="/services" element={<ProtectedRoute><MastersolisServices /></ProtectedRoute>} />
        <Route path="/projects" element={<ProtectedRoute><ProjectsPage /></ProtectedRoute>} />
        <Route path="/contact" element={<ProtectedRoute><ContactPage /></ProtectedRoute>} />
        <Route path="/blog" element={<ProtectedRoute><Blog /></ProtectedRoute>} />
        <Route path="/careers" element={<ProtectedRoute><CareersPage /></ProtectedRoute>} />
        
        {/* Admin-only routes */}
        <Route path="/admin/*" element={
          <AdminRoute>
            <AdminLayoutWrapper>
              <Routes>
                {/* Dashboard shows Overview content */}
                <Route path="dashboard" element={<Dashboard />} />
                
                {/* Applications Management */}
                <Route path="applications" element={<AdminApplications />} />
                
                {/* Jobs Management */}
                <Route path="jobs" element={<AdminJobsManagement />} />
                <Route path="job-manager" element={<AdminJobsManagement />} />
                
                {/* Projects - Using the public ProjectsPage for now */}
                <Route path="projects" element={<ProjectsPage />} />
                
                {/* Blog - Shows blog management in Dashboard */}
                <Route path="blog" element={<Dashboard />} />
                
                {/* Services - Using the public Services page for now */}
                <Route path="services" element={<MastersolisServices />} />
                
                {/* Inquiries */}
                <Route path="inquiries" element={<Inqueries />} />
                
                {/* Default redirect to dashboard */}
                <Route path="" element={<Navigate to="/admin/dashboard" replace />} />
              </Routes>
            </AdminLayoutWrapper>
          </AdminRoute>
        } />

        {/* Redirect /dashboard to /home for regular users */}
        <Route path="/dashboard" element={<Navigate to="/home" replace />} />
        
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}
export default App;