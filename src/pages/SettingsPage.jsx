import React, { useState } from 'react';
import {
  ShieldCheckIcon,
  GlobeAltIcon,
  SwatchIcon,
  TrashIcon,
  PlusIcon,
  MoonIcon,
  SunIcon,
  CommandLineIcon
} from '@heroicons/react/24/outline';
import { toast } from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import AccessDenied from '../components/common/AccessDenied';

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('general');
  const { isSuperAdmin } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();

  const tabs = [
    { id: 'general', name: 'Global Console', icon: GlobeAltIcon },
    { id: 'admin', name: 'Staff Authority', icon: ShieldCheckIcon },
    { id: 'categories', name: 'Blueprint Assets', icon: SwatchIcon },
    { id: 'system', name: 'System Config', icon: CommandLineIcon },
  ];

  const [categories, setCategories] = useState([
    'Pillars', 'Base', 'Domes', 'Doors', 'Decorations', 'Patti', 'Chaat', 'Background'
  ]);

  const handleDeleteCategory = (cat) => {
    if (!isSuperAdmin) {
      toast.error('Insufficient authority');
      return;
    }
    setCategories(prev => prev.filter(c => c !== cat));
    toast.success('Classification Purged');
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 font-inter">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight uppercase">System Settings</h1>
          <p className="text-text-secondary mt-1 font-medium text-sm">Fine-tuning the core parameters of the Temple Designer ecosystem.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                w-full flex items-center gap-4 px-5 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all border
                ${activeTab === tab.id
                  ? 'bg-accent text-bg-primary border-accent shadow-xl shadow-accent/20'
                  : 'text-text-secondary hover:bg-white/5 hover:text-white border-transparent hover:border-white/10'}
              `}
            >
              <tab.icon className="w-5 h-5" />
              {tab.name}
            </button>
          ))}
        </div>

        <div className="lg:col-span-3">
          <div className="glass-card p-6 sm:p-10 shadow-2xl border-white/5 min-h-[500px]">
            {activeTab === 'general' && (
              <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="flex items-center gap-3 pb-6 border-b border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center text-accent">
                    <GlobeAltIcon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-black text-white uppercase tracking-tighter">Global Parameters</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-1 opacity-60">Site Identity</label>
                    <input type="text" className="w-full input-field py-4" defaultValue="A1 Temple Designer" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-1 opacity-60">Support Channel</label>
                    <input type="email" className="w-full input-field py-4" defaultValue="support@a1temple.com" />
                  </div>
                </div>

                <div className="space-y-4 pt-6 border-t border-white/5">
                  <div className="flex items-center justify-between p-4 sm:p-6 rounded-2xl bg-white/5 border border-white/5 group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-text-secondary">
                        {isDarkMode ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
                      </div>
                      <div>
                        <p className="text-white text-sm font-black uppercase tracking-wide">Interface Mode</p>
                        <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest opacity-60">Toggle between dark and light UI</p>
                      </div>
                    </div>
                    <button
                      onClick={toggleTheme}
                      className={`w-12 h-6 rounded-full relative transition-colors duration-300 border border-white/10 ${isDarkMode ? 'bg-accent' : 'bg-white/10'}`}
                    >
                      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 ${isDarkMode ? 'left-7' : 'left-1'}`} />
                    </button>
                  </div>
                </div>

                <div className="pt-6 flex justify-end">
                  <button className="btn-primary px-10 py-4 font-black uppercase tracking-widest text-[10px] shadow-xl shadow-accent/20" onClick={() => toast.success('Parameters Synchronized')}>Commit Changes</button>
                </div>
              </div>
            )}

            {activeTab === 'admin' && (
              <div className="h-full flex flex-col items-center justify-center py-20 text-center animate-in fade-in slide-in-from-right-4 duration-500">
                <ShieldCheckIcon className="w-20 h-20 text-accent/20 mb-6" />
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Authority Registry</h3>
                <p className="text-text-secondary max-w-sm mx-auto font-medium mt-2">Management of staff authority levels is handled via the centralized Manager.</p>
              </div>
            )}

            {activeTab === 'categories' && (
              <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="flex items-center justify-between pb-6 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center text-accent">
                      <SwatchIcon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-black text-white uppercase tracking-tighter">Blueprint Classifications</h3>
                  </div>
                  {isSuperAdmin && (
                    <button className="btn-primary px-6 py-3 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest shadow-lg shadow-accent/20">
                      <PlusIcon className="w-4 h-4" /> Define New
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categories.map(cat => (
                    <div key={cat} className="flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-accent/20 transition-all group">
                      <span className="text-white font-black text-[11px] uppercase tracking-widest">{cat}</span>
                      <button
                        onClick={() => handleDeleteCategory(cat)}
                        className="text-text-secondary hover:text-danger p-2 transition-colors opacity-0 group-hover:opacity-100 disabled:opacity-0"
                        disabled={!isSuperAdmin}
                      >
                        <TrashIcon className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
                {!isSuperAdmin && (
                  <div className="bg-danger/5 border border-danger/10 p-5 rounded-2xl flex items-center gap-4">
                    <ShieldCheckIcon className="w-6 h-6 text-danger shrink-0" />
                    <p className="text-[10px] font-black text-danger uppercase tracking-widest">Administrative clearance required to modify blueprint taxonomies.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'system' && (
              isSuperAdmin ? (
                <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="flex items-center gap-3 pb-6 border-b border-white/5">
                    <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center text-accent">
                      <CommandLineIcon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-black text-white uppercase tracking-tighter">System Configuration</h3>
                  </div>
                  <div className="bg-white/5 border border-white/5 p-8 rounded-3xl text-center">
                    <p className="text-text-secondary font-black uppercase tracking-widest text-xs">Environment variable synchronization pending...</p>
                  </div>
                </div>
              ) : <AccessDenied />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
