import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Zap, LogOut } from 'lucide-react';
import { authService } from '../services/api';

export default function Navbar() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef(null);
  const [userData, setUserData] = useState({ name: 'User Name', email: 'user@example.com' });

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    let mounted = true;
    const fetchUser = async () => {
      try {
        const res = await authService.getCurrentUser();
        if (mounted && res && (res.name || res.email)) {
          setUserData({ name: res.name || userData.name, email: res.email || userData.email });
        }
      } catch (err) {
        // ignore - user not logged in
      }
    };
    fetchUser();
    return () => { mounted = false };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogout = async () => {
    await authService.logout();
    navigate('/login');
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <nav className="fixed w-full top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-md">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">MasterSolis Infotech</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/home" className="text-gray-900 font-medium hover:text-blue-600 transition-colors">Home</Link>
            <Link to="/about" className="text-gray-600 hover:text-blue-600 transition-colors">About</Link>
            <Link to="/careers" className="text-gray-600 hover:text-blue-600 transition-colors">Job Postings</Link>
            <Link to="/services" className="text-gray-600 hover:text-blue-600 transition-colors">Services</Link>
            <Link to="/projects" className="text-gray-600 hover:text-blue-600 transition-colors">Projects</Link>
            <Link to="/blog" className="text-gray-600 hover:text-blue-600 transition-colors">Blog</Link>
            <Link to="/contact" className="ml-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold shadow hover:from-blue-600 hover:to-purple-600 transition-all">Contact</Link>

            {/* Profile Dropdown */}
            <div className="relative ml-4" ref={profileRef}>
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center text-gray-800 font-semibold hover:shadow-sm transition-all"
              >
                {getInitials(userData.name)}
              </button>

              {/* Dropdown Menu */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2">
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="text-sm font-semibold text-gray-900">{userData.name}</p>
                    <p className="text-xs text-gray-500 mt-1 break-words">{userData.email}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center space-x-2"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-6 space-y-4">
            <Link to="/home" onClick={() => setIsMenuOpen(false)} className="block text-gray-900 font-medium hover:text-blue-600 transition-colors">Home</Link>
            <Link to="/about" onClick={() => setIsMenuOpen(false)} className="block text-gray-600 hover:text-blue-600 transition-colors">About</Link>
              <Link to="/careers" onClick={() => setIsMenuOpen(false)} className="block text-gray-600 hover:text-blue-600 transition-colors">Job Postings</Link>
            <Link to="/services" onClick={() => setIsMenuOpen(false)} className="block text-gray-600 hover:text-blue-600 transition-colors">Services</Link>
            <Link to="/projects" onClick={() => setIsMenuOpen(false)} className="block text-gray-600 hover:text-blue-600 transition-colors">Projects</Link>
            <Link to="/blog" onClick={() => setIsMenuOpen(false)} className="block text-gray-600 hover:text-blue-600 transition-colors">Blog</Link>
            <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="block bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-full text-center">Contact</Link>

            {/* Mobile Profile Section */}
            <div className="border-t border-gray-200 pt-4 mt-4">
              <div className="px-4 py-3 bg-gray-50 rounded-lg">
                <p className="text-sm font-semibold text-gray-900">{userData.name}</p>
                <p className="text-xs text-gray-500 mt-1">{userData.email}</p>
              </div>
              <button
                onClick={() => { setIsMenuOpen(false); handleLogout(); }}
                className="mt-3 w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center space-x-2"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
