import React, { useState, useEffect, useCallback } from 'react';
import { 
  ShieldCheckIcon, 
  MagnifyingGlassIcon, 
  PlusIcon,
  PencilSquareIcon,
  TrashIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import { DUMMY_ADMINS } from '../data/mockData';
import ConfirmationModal from '../components/common/ConfirmationModal';
import AccessDenied from '../components/common/AccessDenied';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-hot-toast';

const AdminFormModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Admin"
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      toast.error("Name and Email are required");
      return;
    }
    onSave(formData);
    setFormData({ name: "", email: "", phone: "", role: "Admin" });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="glass-card w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
          <h2 className="text-xl font-black text-white uppercase tracking-tighter">Provision Staff</h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/10 text-text-secondary transition-colors">
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-1 opacity-60">Full Name *</label>
            <input 
              name="name"
              required 
              className="w-full input-field py-4" 
              placeholder="Ex: Junaid Shaikh" 
              value={formData.name} 
              onChange={handleChange} 
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-1 opacity-60">Email Address *</label>
              <input 
                name="email"
                required 
                type="email" 
                className="w-full input-field py-4" 
                placeholder="junaid@gmail.com" 
                value={formData.email} 
                onChange={handleChange} 
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-1 opacity-60">Phone Number</label>
              <input 
                name="phone"
                className="w-full input-field py-4" 
                placeholder="9876543210" 
                value={formData.phone} 
                onChange={handleChange} 
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-1 opacity-60">Role Assignment</label>
            <select 
              name="role"
              className="w-full input-field py-4 bg-bg-surface appearance-none" 
              value={formData.role} 
              onChange={handleChange}
            >
              <option value="Super Admin">Super Admin</option>
              <option value="Admin">Admin</option>
              <option value="Moderator">Moderator</option>
            </select>
          </div>
          <div className="pt-6 flex gap-4">
            <button type="button" onClick={onClose} className="flex-1 btn-secondary py-4 font-black uppercase tracking-widest text-[10px]">Cancel</button>
            <button 
              type="submit" 
              disabled={!formData.name || !formData.email}
              className="flex-1 btn-primary py-4 font-black uppercase tracking-widest text-[10px] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add Admin
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const AdminsPage = () => {
  const [admins, setAdmins] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const { isSuperAdmin } = useAuth();

  useEffect(() => {
    setAdmins(DUMMY_ADMINS);
    setLoading(false);
  }, []);

  const handleAddAdmin = (newAdminData) => {
    const newAdmin = {
      id: Date.now().toString(),
      ...newAdminData,
      status: "Active",
      joined: new Date().toISOString().split('T')[0]
    };
    setAdmins(prev => [newAdmin, ...prev]);
    toast.success('New staff member added instantly');
  };

  const handleDelete = useCallback(() => {
    if (deleteId) {
      setAdmins(prev => prev.filter(a => a.id !== deleteId));
      toast.success('Admin credentials revoked');
      setDeleteId(null);
    }
  }, [deleteId]);

  if (!isSuperAdmin) {
    return <AccessDenied />;
  }

  const filteredAdmins = admins.filter(admin => 
    admin.name.toLowerCase().includes(search.toLowerCase()) || 
    admin.email.toLowerCase().includes(search.toLowerCase())
  );

  const getRoleBadge = (role) => {
    switch (role) {
      case 'Super Admin': return 'bg-accent/10 text-accent border-accent/20';
      case 'Admin': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'Moderator': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default: return 'bg-white/10 text-white border-white/20';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 font-inter">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight uppercase">Staff Authority</h1>
          <p className="text-text-secondary mt-1 font-medium text-sm">Managing console access and authority levels.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="btn-primary flex items-center gap-2 shadow-lg shadow-accent/20 px-6 py-3 text-xs font-black uppercase tracking-widest"
        >
          <PlusIcon className="w-5 h-5" />
          Provision Staff
        </button>
      </div>

      <div className="relative w-full md:w-96">
        <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary opacity-50" />
        <input
          type="text"
          placeholder="Search staff registry..."
          className="w-full bg-bg-surface border border-border-subtle text-white rounded-xl pl-10 pr-4 py-3.5 focus:outline-none focus:border-accent transition-all placeholder:text-text-secondary/30"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="glass-card overflow-hidden shadow-2xl border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 border-b border-border-subtle">
                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">Admin Profile</th>
                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">Contact</th>
                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary text-center">Role</th>
                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary text-center">Status</th>
                <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary text-right">Control</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {loading ? (
                [1, 2, 3].map(i => <tr key={i} className="animate-pulse"><td colSpan="5" className="px-6 py-8"><div className="h-10 bg-white/5 rounded-lg w-full" /></td></tr>)
              ) : filteredAdmins.length > 0 ? (
                filteredAdmins.map((admin) => (
                  <tr key={admin.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-white/10 to-transparent flex items-center justify-center text-accent font-black group-hover:scale-110 transition-transform shadow-xl uppercase">
                          {admin.name.charAt(0)}
                        </div>
                        <span className="text-white font-black text-sm tracking-wide uppercase">{admin.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="space-y-1">
                        <p className="text-white/80 text-xs font-medium">{admin.email}</p>
                        <p className="text-text-secondary text-[10px] font-bold">{admin.phone}</p>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${getRoleBadge(admin.role)}`}>
                        {admin.role}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${admin.status === 'Active' ? 'bg-success shadow-[0_0_8px_rgba(76,175,80,0.5)]' : 'bg-danger'}`} />
                        <span className={`text-[9px] font-black uppercase tracking-widest ${admin.status === 'Active' ? 'text-success' : 'text-danger'}`}>{admin.status}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <button 
                        onClick={() => setDeleteId(admin.id)}
                        className="p-2.5 rounded-xl bg-white/5 hover:bg-danger/20 text-text-secondary hover:text-danger transition-all border border-transparent hover:border-danger/20"
                      >
                        <TrashIcon className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-20 text-center opacity-30 italic">Registry is clear</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AdminFormModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleAddAdmin} 
      />

      <ConfirmationModal 
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Revoke Credentials"
        message="Are you sure you want to revoke this staff member's clearance? They will be immediately disconnected from the console and their credentials will be purged."
      />
    </div>
  );
};

export default AdminsPage;
