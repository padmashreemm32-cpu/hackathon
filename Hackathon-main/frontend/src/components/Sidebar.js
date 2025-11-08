import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Code2,
  FileText,
  Settings,
  MessageSquare,
  LogOut
} from 'lucide-react';
import { authService } from '../services/api';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const sidebarLinks = [
    { icon: LayoutDashboard, label: 'Overview', path: '/admin/dashboard' },
    { icon: Users, label: 'Applications', path: '/admin/applications' },
    { icon: Briefcase, label: 'Job Manager', path: '/admin/jobs' },
    { icon: Code2, label: 'Projects', path: '/admin/projects' },
    { icon: FileText, label: 'Blog Posts', path: '/admin/blog' },
    { icon: Settings, label: 'Services', path: '/admin/services' },
    { icon: MessageSquare, label: 'Inquiries', path: '/admin/inquiries' },
  ];

  const handleLogout = async () => {
    await authService.logout();
    navigate('/login');
  };

  return (
    <div className="w-64 bg-gradient-to-b from-blue-600 to-blue-700 text-white min-h-screen fixed">
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-8">Mastersolis</h1>
        <h2 className="text-sm font-semibold text-blue-100 mb-4">Admin Dashboard</h2>
        
        <nav className="space-y-2">
          {sidebarLinks.map((link) => (
            <a
              key={link.label}
              onClick={() => navigate(link.path)}
              className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors
                ${location.pathname === link.path
                  ? 'bg-white/10 text-white' 
                  : 'hover:bg-white/5 text-blue-100'
                }`}
            >
              <link.icon size={20} />
              <span>{link.label}</span>
            </a>
          ))}
        </nav>
      </div>

      <div className="absolute bottom-0 w-64 p-6">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 p-3 rounded-lg text-blue-100 hover:bg-white/5 w-full"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}