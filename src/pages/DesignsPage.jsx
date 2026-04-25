import React, { useState, useEffect, useCallback } from 'react';
import {
  MagnifyingGlassIcon,
  TrashIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import { DUMMY_USERS, DUMMY_DESIGNS } from '../data/mockData';
import ConfirmationModal from '../components/common/ConfirmationModal';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-hot-toast';

const DesignDetailsModal = ({ design, onClose }) => {
  if (!design) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="glass-card w-full max-w-4xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col md:flex-row shadow-2xl">
        <div className="md:w-1/2 h-64 md:h-auto overflow-hidden bg-bg-primary"><img src={design.image} alt={design.projectName} className="w-full h-full object-cover" /></div>
        <div className="md:w-1/2 p-8 space-y-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xs font-black text-text-secondary uppercase tracking-[0.3em]">Project Dossier</h2>
              <button onClick={onClose} className="p-2 rounded-xl hover:bg-white/10 text-text-secondary transition-colors"><XMarkIcon className="w-6 h-6" /></button>
            </div>
            <div className="space-y-6">
              <div><p className="text-[10px] font-black text-text-secondary uppercase tracking-widest opacity-40">Project Name</p><h3 className="text-3xl font-black text-white uppercase tracking-tighter mt-1">{design.projectName}</h3></div>
              <div className="grid grid-cols-2 gap-4">
                <div><p className="text-[10px] font-black text-text-secondary uppercase tracking-widest opacity-40">Architect</p><p className="text-white font-bold mt-1 uppercase">{design.userName}</p></div>
                <div><p className="text-[10px] font-black text-text-secondary uppercase tracking-widest opacity-40">Project ID</p><p className="text-accent font-bold mt-1 uppercase">#{design.id}</p></div>
              </div>
              <div><p className="text-[10px] font-black text-text-secondary uppercase tracking-widest opacity-40">Contact Information</p><p className="text-white font-bold mt-1">{design.email}</p><p className="text-text-secondary text-sm font-bold mt-0.5">{design.phone}</p></div>
            </div>
          </div>
          <button className="w-full btn-primary py-4 uppercase tracking-widest font-black text-[10px]" onClick={() => toast.success('Initializing download...')}>
            <ArrowDownTrayIcon className="w-5 h-5 mr-2 inline-block" /> Export Blueprint
          </button>
        </div>
      </div>
    </div>
  );
};

const DesignsPage = () => {
  const [designs, setDesigns] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedDesign, setSelectedDesign] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const { isSuperAdmin } = useAuth();

  useEffect(() => {
    const designsWithUserInfo = DUMMY_DESIGNS.map(design => {
      const user = DUMMY_USERS.find(u => u.id === design.userId);
      return { ...design, userName: user ? user.name : "Unknown", email: user ? user.email : "N/A", phone: user ? user.phone : "N/A" };
    });
    setDesigns(designsWithUserInfo);
    setLoading(false);
  }, []);

  const handleDelete = useCallback(() => {
    if (deleteId) {
      if (!isSuperAdmin) { toast.error('Authority level insufficient'); setDeleteId(null); return; }
      setDesigns(prev => prev.filter(d => d.id !== deleteId));
      toast.success('Blueprint purged');
      setDeleteId(null);
    }
  }, [deleteId, isSuperAdmin]);

  const filteredDesigns = designs.filter(design => design.projectName.toLowerCase().includes(search.toLowerCase()) || design.userName.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 font-inter">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div><h1 className="text-3xl font-black text-white tracking-tight uppercase">Design Vault</h1><p className="text-text-secondary mt-1 font-medium text-sm">Reviewing user-generated temple architecture and blueprints.</p></div>
        <div className="relative w-full md:w-96">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary opacity-50" />
          <input type="text" placeholder="Search projects or architects..." className="w-full bg-bg-surface border border-border-subtle text-white rounded-xl pl-10 pr-4 py-3.5 focus:outline-none focus:border-accent transition-all placeholder:text-text-secondary/30" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {loading ? [1, 2, 3, 4].map(i => <div key={i} className="glass-card aspect-[4/5] animate-pulse bg-white/5" />) : filteredDesigns.length > 0 ? (
          filteredDesigns.map((design) => (
            <div key={design.id} className="glass-card group overflow-hidden flex flex-col hover:border-accent/40 transition-all shadow-2xl transform hover:-translate-y-1 duration-300">
              <div className="aspect-[4/3] bg-bg-primary relative overflow-hidden cursor-pointer" onClick={() => setSelectedDesign(design)}>
                <img src={design.image} alt={design.projectName} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="p-3 rounded-2xl bg-white/95 text-bg-primary shadow-2xl"><EyeIcon className="w-6 h-6" /></div>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div><h3 className="text-white font-black text-lg leading-tight mb-2 uppercase truncate group-hover:text-accent transition-colors">{design.projectName}</h3><p className="text-text-secondary text-[10px] font-black uppercase tracking-widest">{design.userName}</p></div>
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] font-black text-accent uppercase tracking-widest">ID: #{design.id}</span>
                  <button onClick={() => setDeleteId(design.id)} className="p-2 rounded-xl bg-white/5 hover:bg-danger/20 text-text-secondary hover:text-danger transition-all"><TrashIcon className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          ))
        ) : <div className="col-span-full py-20 text-center opacity-30 italic">No blueprints found in the vault</div>}
      </div>

      <DesignDetailsModal design={selectedDesign} onClose={() => setSelectedDesign(null)} />
      <ConfirmationModal isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Purge Blueprint" message="Are you sure you want to remove this project from the archives? This action is irreversible." />
    </div>
  );
};

export default DesignsPage;
