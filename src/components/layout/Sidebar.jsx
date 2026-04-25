import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  HomeIcon, 
  UsersIcon, 
  PhotoIcon, 
  FolderIcon, 
  ShieldCheckIcon, 
  Cog6ToothIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const Sidebar = ({ isOpen, onClose }) => {
  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: HomeIcon },
    { name: 'SVG Manager', href: '/svg-manager', icon: FolderIcon },
    { name: 'Users', href: '/users', icon: UsersIcon },
    { name: 'User Designs', href: '/designs', icon: PhotoIcon },
    { name: 'Admin Manager', href: '/admins', icon: ShieldCheckIcon },
    { name: 'Settings', href: '/settings', icon: Cog6ToothIcon },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[50] lg:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      <aside className={`
        fixed top-0 left-0 h-full bg-bg-surface/80 backdrop-blur-xl border-r border-border-subtle z-[51] transition-all duration-500 font-inter
        ${isOpen ? 'translate-x-0 w-72' : '-translate-x-full lg:translate-x-0 w-72 lg:w-20'}
      `}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-border-subtle bg-white/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-bg-primary font-black shadow-lg shadow-accent/20">
              A
            </div>
            <h1 className={`text-white font-black uppercase tracking-tighter transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 lg:hidden'}`}>A1 Console</h1>
          </div>
          <button onClick={onClose} className="lg:hidden text-text-secondary hover:text-white">
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        <nav className="p-4 space-y-2 mt-4">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) => `
                flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 group relative overflow-hidden
                ${isActive 
                  ? 'bg-accent text-bg-primary font-black shadow-xl shadow-accent/20' 
                  : 'text-text-secondary hover:bg-white/5 hover:text-white'}
              `}
              onClick={() => window.innerWidth < 1024 && onClose()}
            >
              <item.icon className="w-6 h-6 shrink-0 z-10" />
              <span className={`text-[11px] uppercase tracking-[0.2em] z-10 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 lg:hidden'}`}>
                {item.name}
              </span>
              
              {/* Active Indicator Glow */}
              <div className={`
                absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none
                ${isOpen ? '' : 'lg:hidden'}
              `} />
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-6 left-0 w-full px-6 text-[10px] font-black text-text-secondary uppercase tracking-[0.3em] opacity-30 text-center">
          {isOpen ? 'Production v1.0.4' : 'V1'}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
