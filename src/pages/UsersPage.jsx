import React, { useState, useEffect, useCallback } from 'react';
import { 
  MagnifyingGlassIcon, 
  TrashIcon, 
  EyeIcon, 
  XMarkIcon,
  PencilSquareIcon,
  PhoneIcon,
  EnvelopeIcon,
  CalendarDaysIcon,
  IdentificationIcon
} from '@heroicons/react/24/outline';
import { DUMMY_USERS } from '../data/mockData';
import ConfirmationModal from '../components/common/ConfirmationModal';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-hot-toast';

const UserDetailsModal = React.memo(({ user, onClose }) => {
  if (!user) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="glass-card w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-transparent p-[1px] shadow-2xl">
              <div className="w-full h-full rounded-2xl bg-bg-primary flex items-center justify-center text-2xl font-black text-white uppercase">{user.name.charAt(0)}</div>
            </div>
            <div><h2 className="text-2xl font-black text-white uppercase tracking-tighter">{user.name}</h2><p className="text-accent text-[10px] font-black uppercase tracking-[0.2em]">{user.gender} • Designer</p></div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-white/10 text-text-secondary transition-colors"><XMarkIcon className="w-6 h-6" /></button>
        </div>
        <div className="p-10 grid grid-cols-2 gap-10">
          <div className="space-y-6">
            <div><p className="text-[10px] font-black text-text-secondary uppercase tracking-widest opacity-40">Contact Channel</p><div className="flex items-center gap-3 mt-2 text-white font-bold"><EnvelopeIcon className="w-5 h-5 opacity-40" /><span>{user.email}</span></div><div className="flex items-center gap-3 mt-2 text-white font-bold"><PhoneIcon className="w-5 h-5 opacity-40" /><span>{user.phone}</span></div></div>
            <div><p className="text-[10px] font-black text-text-secondary uppercase tracking-widest opacity-40">System Identity</p><div className="flex items-center gap-3 mt-2 text-white font-bold"><IdentificationIcon className="w-5 h-5 opacity-40" /><span className="uppercase">#{user.id}</span></div></div>
          </div>
          <div className="space-y-6">
            <div><p className="text-[10px] font-black text-text-secondary uppercase tracking-widest opacity-40">Architectural Tenure</p><div className="flex items-center gap-3 mt-2 text-white font-bold"><CalendarDaysIcon className="w-5 h-5 opacity-40" /><span>Joined {user.joined}</span></div></div>
          </div>
        </div>
        <div className="p-8 bg-white/5 text-center"><button onClick={onClose} className="btn-secondary px-10 py-3 uppercase text-[10px] font-black tracking-widest">Close Dossier</button></div>
      </div>
    </div>
  );
});

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const { isSuperAdmin } = useAuth();

  useEffect(() => { setUsers(DUMMY_USERS); setLoading(false); }, []);

  const handleDelete = useCallback(() => {
    if (deleteId) {
      if (!isSuperAdmin) { toast.error('Authority level insufficient'); setDeleteId(null); return; }
      setUsers(prev => prev.filter(u => u.id !== deleteId));
      toast.success('User purged from archives');
      setDeleteId(null);
    }
  }, [deleteId, isSuperAdmin]);

  const filteredUsers = users.filter(user => user.name.toLowerCase().includes(search.toLowerCase()) || user.email.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 font-inter">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div><h1 className="text-3xl font-black text-white tracking-tight uppercase">Designer Registry</h1><p className="text-text-secondary mt-1 font-medium text-sm">Managing verified architects within the ecosystem.</p></div>
        <div className="relative w-full sm:w-80">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary opacity-50" />
          <input type="text" placeholder="Search registry..." className="w-full bg-bg-surface border border-border-subtle text-white rounded-xl pl-10 pr-4 py-3.5 focus:outline-none focus:border-accent transition-all placeholder:text-text-secondary/30" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="glass-card overflow-hidden shadow-2xl border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 border-b border-border-subtle">
                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">Identity</th>
                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">Contact</th>
                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary text-center">Projects</th>
                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary text-right">Control</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {loading ? [1, 2, 3].map(i => <tr key={i} className="animate-pulse"><td colSpan="4" className="px-6 py-8"><div className="h-10 bg-white/5 rounded-lg w-full" /></td></tr>) : filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-6 py-5"><div className="flex items-center gap-4"><div className="w-10 h-10 rounded-xl bg-gradient-to-br from-white/10 to-transparent flex items-center justify-center text-accent font-black group-hover:scale-110 transition-transform shadow-xl uppercase">{user.name.charAt(0)}</div><span className="text-white font-black text-sm tracking-wide uppercase">{user.name}</span></div></td>
                    <td className="px-6 py-5"><div className="space-y-1"><p className="text-white/80 text-xs font-medium">{user.email}</p><p className="text-text-secondary text-[10px] font-bold">{user.phone}</p></div></td>
                    <td className="px-6 py-5 text-center"><span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-widest text-text-secondary">Active</span></td>
                    <td className="px-6 py-5 text-right"><div className="flex justify-end gap-2"><button onClick={() => setSelectedUser(user)} className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-text-secondary hover:text-white transition-all"><EyeIcon className="w-4 h-4" /></button><button onClick={() => setDeleteId(user.id)} className="p-2.5 rounded-xl bg-white/5 hover:bg-danger/20 text-text-secondary hover:text-danger transition-all"><TrashIcon className="w-4 h-4" /></button></div></td>
                  </tr>
                ))
              ) : <tr><td colSpan="4" className="px-6 py-20 text-center opacity-30 italic">No designers found</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <UserDetailsModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      <ConfirmationModal isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Purge Identity" message="Are you sure you want to remove this architect from the archives? All associated records will be disconnected." />
    </div>
  );
};

export default UsersPage;
