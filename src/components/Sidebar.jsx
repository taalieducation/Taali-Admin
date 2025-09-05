import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { 
  Home, 
  Info, 
  Users, 
  UserCheck, 
  Calendar, 
  FolderOpen, 
  Search, 
  Image, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Lock,
  GraduationCap
} from 'lucide-react';
import { logout } from '../features/auth/authSlice';

const Sidebar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Overview', path: '/dashboard', icon: Home, locked: true },
    { name: 'About Us', path: '/dashboard/about-us', icon: Info, locked: true },
    { name: 'Partners', path: '/dashboard/partners', icon: Users, locked: false },
    { name: 'Teams', path: '/dashboard/teams', icon: UserCheck, locked: false },
    { name: 'Events', path: '/dashboard/events', icon: Calendar, locked: false },
    { name: 'Projects', path: '/dashboard/projects', icon: FolderOpen, locked: false },
    { name: 'Research', path: '/dashboard/research', icon: Search, locked: true },
    { name: 'Gallery', path: '/dashboard/gallery', icon: Image, locked: false },
    { name: 'Settings', path: '/dashboard/settings', icon: Settings, locked: false },
  ];

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const NavItem = ({ item, mobile = false }) => {
    const baseClasses = `group flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
      mobile ? 'mb-2' : ''
    }`;
    
    if (item.locked) {
      return (
        <div className={`${baseClasses} text-gray-400 cursor-not-allowed bg-gray-50`}>
          <item.icon className="mr-3 h-5 w-5" />
          <span className="flex-1">{item.name}</span>
          <Lock className="h-4 w-4" />
        </div>
      );
    }

    return (
      <NavLink
        to={item.path}
        className={({ isActive }) =>
          `${baseClasses} ${
            isActive
              ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
              : 'text-gray-700 hover:bg-gray-50 hover:text-blue-600'
          }`
        }
        onClick={() => mobile && setIsMobileMenuOpen(false)}
      >
        <item.icon className="mr-3 h-5 w-5" />
        <span>{item.name}</span>
      </NavLink>
    );
  };

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-md bg-white shadow-md text-gray-600 hover:text-blue-600"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed lg:relative lg:translate-x-0 transform ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      } transition-transform duration-300 ease-in-out z-50 lg:z-0`}>
        <div className="flex flex-col w-64 h-screen bg-white shadow-xl border-r border-gray-200">
          {/* Logo */}
          <div className="flex items-center justify-center h-20 px-6 border-b border-gray-200">
            <div className="flex items-center space-x-2">
            <img src='/LogoIcon.png' width={200} height={200} alt='Logo Of Website' className="h-12 w-12" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">TAALI</h1>
                <p className="text-xs text-gray-500">Education & Research</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            {menuItems.map((item) => (
              <NavItem key={item.name} item={item} mobile={isMobileMenuOpen} />
            ))}
          </nav>

          {/* Logout button */}
          <div className="p-4 border-t border-gray-200">
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-4 py-3 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 transition-colors duration-200"
            >
              <LogOut className="mr-3 h-5 w-5" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;