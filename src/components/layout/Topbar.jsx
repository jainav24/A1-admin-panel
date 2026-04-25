import React, { useState, useRef, useEffect } from 'react';
import { 
  Bars3Icon, 
  BellIcon, 
  SunIcon, 
  MoonIcon,
  ArrowRightOnRectangleIcon,
  UserCircleIcon,
  ChevronDownIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const Topbar = ({ toggleSidebar, isSidebarOpen }) => {
  const { adminData, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('System Terminated. Session Cleared.');
      navigate('/login');
    } catch (error) {
      toast.error('Logout Sequence Failed');
    }
  };

  return (
    <header className="h-16 bg-bg-surface/50 backdrop-blur-xl border-b border-border-subtle sticky top-0 z-[49] px-4 sm:px-6 flex items-center justify-between font-inter">
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="p-2.5 rounded-xl bg-white/5 text-text-secondary hover:text-white transition-all border border-transparent hover:border-white/10"
        >
          <Bars3Icon className="w-6 h-6" />
        </button>
        <h2 className="text-sm font-black text-white hidden sm:block uppercase tracking-widest opacity-80">
          Console <span className="text-accent opacity-100">Overview</span>
        </h2>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl hover:bg-white/5 text-text-secondary hover:text-white transition-all border border-transparent hover:border-white/10"
        >
          {isDarkMode ? <SunIcon className="w-6 h-6" /> : <MoonIcon className="w-6 h-6" />}
        </button>

        <button className="p-2.5 rounded-xl hover:bg-white/5 text-text-secondary hover:text-white transition-all relative group border border-transparent hover:border-white/10">
          <BellIcon className="w-6 h-6" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-accent rounded-full border-2 border-bg-surface group-hover:scale-110 transition-transform" />
        </button>

        <div className="h-8 w-px bg-border-subtle mx-2" />

        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-3 pl-2 group"
          >
            <div className="text-right hidden sm:block">
              <p className="text-[11px] font-black text-white uppercase tracking-wide group-hover:text-accent transition-colors leading-none">{adminData?.name || 'Admin'}</p>
              <p className="text-[9px] text-text-secondary font-black uppercase tracking-widest mt-1 opacity-60">{adminData?.role || 'Staff'}</p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-white/10 to-transparent border border-white/10 flex items-center justify-center text-accent font-black uppercase shadow-lg group-hover:scale-105 transition-all">
              {adminData?.name?.charAt(0) || 'A'}
            </div>
            <ChevronDownIcon className={`w-4 h-4 text-text-secondary group-hover:text-white transition-transform duration-300 ${isProfileOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Profile Dropdown */}
          {isProfileOpen && (
            <div className="absolute right-0 mt-4 w-64 glass-card overflow-hidden shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="p-4 bg-white/5 border-b border-white/5">
                <p className="text-xs font-black text-white uppercase tracking-widest">{adminData?.name}</p>
                <p className="text-[10px] text-text-secondary font-bold truncate mt-1">{adminData?.email}</p>
              </div>
              <div className="p-2">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[10px] font-black text-text-secondary hover:text-white hover:bg-white/5 transition-all uppercase tracking-widest">
                  <UserCircleIcon className="w-5 h-5" />
                  Security Profile
                </button>
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[10px] font-black text-danger hover:bg-danger/10 transition-all uppercase tracking-widest"
                >
                  <ArrowRightOnRectangleIcon className="w-5 h-5" />
                  Terminate Session
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
