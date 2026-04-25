import React, { useState, useEffect } from 'react';
import { 
  UsersIcon, 
  PhotoIcon, 
  FolderIcon, 
  ShieldCheckIcon,
  ArrowUpIcon,
  ChevronRightIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import { DUMMY_USERS, DUMMY_DESIGNS, DUMMY_SVG_ASSETS, DUMMY_ADMINS } from '../data/mockData';
import { useAuth } from '../contexts/AuthContext';

const DashboardPage = () => {
  const [loading, setLoading] = useState(true);
  const { adminData } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { name: 'Total Users', value: DUMMY_USERS.length, icon: UsersIcon, change: '+12%', color: 'text-blue-500' },
    { name: 'Total Designs', value: DUMMY_DESIGNS.length, icon: PhotoIcon, change: '+5%', color: 'text-purple-500' },
    { name: 'Total SVG Assets', value: DUMMY_SVG_ASSETS.length, icon: FolderIcon, change: '+8%', color: 'text-accent' },
    { name: 'Total Admins', value: DUMMY_ADMINS.length, icon: ShieldCheckIcon, change: '0%', color: 'text-success' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 font-inter">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight uppercase">Command <span className="text-accent">Center</span></h1>
          <p className="text-text-secondary mt-1 font-medium text-xs uppercase opacity-60 tracking-[0.2em]">Operational Overview & Security Pulse</p>
        </div>
        <div className="bg-white/5 border border-white/5 px-6 py-3 rounded-2xl flex items-center gap-4 backdrop-blur-md">
           <div className="w-2 h-2 rounded-full bg-success animate-pulse shadow-[0_0_10px_rgba(76,175,80,0.8)]" />
           <p className="text-[10px] font-black text-white uppercase tracking-widest">System Health: Optimal</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading ? (
          [1, 2, 3, 4].map(i => <div key={i} className="glass-card h-32 animate-pulse bg-white/5" />)
        ) : (
          stats.map((stat) => (
            <div key={stat.name} className="glass-card p-6 group hover:border-accent/40 transition-all duration-300 relative overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between mb-4 relative z-10">
                <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform shadow-inner border border-white/5`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-1 text-[9px] font-black px-2 py-1 rounded-lg border uppercase tracking-widest bg-success/5 text-success border-success/20">
                  <ArrowUpIcon className="w-2.5 h-2.5" />
                  {stat.change}
                </div>
              </div>
              <div className="relative z-10">
                <p className="text-text-secondary text-[10px] font-black uppercase tracking-[0.2em]">{stat.name}</p>
                <p className="text-4xl font-black text-white mt-1.5 tracking-tighter">{stat.value}</p>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card overflow-hidden shadow-2xl flex flex-col">
          <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
            <h3 className="text-[11px] font-black text-white uppercase tracking-[0.2em]">Live Operation Stream</h3>
            <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-[9px] font-black uppercase tracking-widest">Active Feed</span>
          </div>
          <div className="p-6 space-y-6 flex-1">
            {DUMMY_DESIGNS.slice(0, 5).map((proj) => {
              const user = DUMMY_USERS.find(u => u.id === proj.userId);
              return (
                <div key={proj.id} className="flex gap-4 items-center group cursor-pointer hover:bg-white/[0.02] p-2 rounded-2xl transition-all">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-white/5 group-hover:border-accent/30 transition-all overflow-hidden shadow-xl">
                    <img src={proj.image} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-sm font-medium">
                      <span className="font-black text-accent uppercase tracking-wide">{user?.name}</span> committed <span className="font-black text-white uppercase tracking-wide">"{proj.projectName}"</span>
                    </p>
                    <div className="flex items-center gap-4 mt-1.5">
                      <p className="text-text-secondary text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5 opacity-60">
                        <ClockIcon className="w-3.5 h-3.5" />
                        {proj.createdAt}
                      </p>
                      <span className="text-[10px] text-success font-black uppercase tracking-widest">Blueprint Synced</span>
                    </div>
                  </div>
                  <ChevronRightIcon className="w-5 h-5 text-text-secondary opacity-0 group-hover:opacity-100 transition-all" />
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="glass-card overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
              <h3 className="text-[11px] font-black text-white uppercase tracking-[0.2em]">Session Staff</h3>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-center gap-4 p-4 rounded-3xl bg-accent/5 border border-accent/20">
                <div className="w-12 h-12 rounded-2xl bg-accent flex items-center justify-center text-bg-primary font-black shadow-lg shadow-accent/20 text-xl uppercase">
                  {adminData?.name?.charAt(0)}
                </div>
                <div>
                  <p className="text-white text-sm font-black tracking-wide uppercase leading-tight">{adminData?.name}</p>
                  <p className="text-accent text-[9px] font-black uppercase tracking-widest mt-1">Logged as {adminData?.role}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 bg-gradient-to-br from-accent/10 to-transparent border-accent/20 relative overflow-hidden group">
             <div className="relative z-10">
               <h4 className="text-white font-black uppercase tracking-widest text-sm">Registry Growth</h4>
               <p className="text-4xl font-black text-white mt-4 tracking-tighter">+12.5%</p>
               <p className="text-text-secondary text-[10px] font-bold uppercase tracking-widest mt-2 opacity-60">Performance index since last epoch</p>
             </div>
             <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/10 rounded-full blur-3xl group-hover:bg-accent/20 transition-all" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
