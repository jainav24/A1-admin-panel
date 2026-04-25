import React, { useState, useEffect, useCallback } from 'react';
import { 
  PlusIcon, 
  MagnifyingGlassIcon, 
  TrashIcon,
  EyeIcon,
  FolderIcon,
  SparklesIcon,
  XMarkIcon,
  PencilSquareIcon,
  CheckCircleIcon,
  XCircleIcon,
  PhotoIcon,
  CloudArrowUpIcon,
  LinkIcon,
  TagIcon,
  Squares2X2Icon
} from '@heroicons/react/24/outline';
import { DUMMY_SVG_ASSETS } from '../data/mockData';
import ConfirmationModal from '../components/common/ConfirmationModal';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-hot-toast';

const CategoryModal = ({ isOpen, onClose, onSave }) => {
  const [catName, setCatName] = useState("");
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="glass-card w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
          <h2 className="text-lg font-black text-white uppercase tracking-tighter">Define New Category</h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/10 text-text-secondary transition-colors"><XMarkIcon className="w-5 h-5" /></button>
        </div>
        <div className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-1 opacity-60">Category Label</label>
            <input autoFocus className="w-full input-field py-4" placeholder="Ex: Jainav / Patti" value={catName} onChange={(e) => {
              const val = e.target.value;
              setCatName(val.charAt(0).toUpperCase() + val.slice(1));
            }} />
          </div>
          <div className="flex gap-4">
            <button onClick={onClose} className="flex-1 btn-secondary py-3 font-black uppercase tracking-widest text-[10px]">Cancel</button>
            <button onClick={() => { onSave(catName); setCatName(""); onClose(); }} disabled={!catName.trim()} className="flex-1 btn-primary py-3 font-black uppercase tracking-widest text-[10px] disabled:opacity-50">Add Category</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const AssetFormModal = ({ isOpen, onClose, onSave, categories, initialData = null }) => {
  const [formData, setFormData] = useState({ name: '', category: 'Pillar', svgUrl: '', isActive: true });
  const [preview, setPreview] = useState('');
  useEffect(() => {
    if (initialData) { setFormData(initialData); setPreview(initialData.svgUrl); }
    else { setFormData({ name: '', category: categories[1] || 'Pillar', svgUrl: '', isActive: true }); setPreview(''); }
  }, [initialData, isOpen, categories]);
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file || file.type !== "image/svg+xml") { toast.error("Valid SVG required"); return; }
    const url = URL.createObjectURL(file);
    setFormData(prev => ({ ...prev, svgUrl: url }));
    setPreview(url);
  };
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="glass-card w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
          <h2 className="text-xl font-black text-white uppercase tracking-tighter">{initialData ? 'Update Blueprint' : 'Define New Asset'}</h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/10 text-text-secondary transition-colors"><XMarkIcon className="w-5 h-5" /></button>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); onSave(formData); onClose(); }} className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-1 opacity-60">Asset Label</label>
            <input required className="w-full input-field py-4" placeholder="Ex: Corinthian Pillar" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-1 opacity-60">Category</label>
              <select className="w-full input-field py-4 bg-bg-surface appearance-none" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}>
                {categories.filter(c => c !== 'All Assets').map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-1 opacity-60">Status</label>
              <select className="w-full input-field py-4 bg-bg-surface appearance-none" value={formData.isActive} onChange={(e) => setFormData({...formData, isActive: e.target.value === 'true'})}>
                <option value="true">Active</option>
                <option value="false">Hidden</option>
              </select>
            </div>
          </div>
          <div className="space-y-4">
            <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-1 opacity-60">Source (URL or File)</label>
            <div className="flex gap-4">
              <input className="flex-1 input-field py-4" placeholder="Paste SVG URL..." value={formData.svgUrl} onChange={(e) => { setFormData({...formData, svgUrl: e.target.value}); setPreview(e.target.value); }} />
              <div className="relative">
                <input type="file" accept=".svg" id="svg-file" className="hidden" onChange={handleFileUpload} />
                <label htmlFor="svg-file" className="btn-secondary h-full px-5 cursor-pointer flex items-center justify-center"><CloudArrowUpIcon className="w-5 h-5" /></label>
              </div>
            </div>
            {preview && (
              <div className="bg-black/20 rounded-2xl p-6 border border-white/5 flex items-center justify-center group relative">
                <img src={preview} alt="Preview" className="w-20 h-20 object-contain brightness-0 invert opacity-70" />
                <button type="button" onClick={() => { setPreview(""); setFormData({...formData, svgUrl: ""}); }} className="absolute top-2 right-2 p-1.5 rounded-lg bg-danger/20 text-danger opacity-0 group-hover:opacity-100 transition-all"><TrashIcon className="w-4 h-4" /></button>
              </div>
            )}
          </div>
          <div className="pt-4 flex gap-4">
            <button type="button" onClick={onClose} className="flex-1 btn-secondary py-4 font-black uppercase tracking-widest text-[10px]">Cancel</button>
            <button type="submit" disabled={!formData.svgUrl} className="flex-1 btn-primary py-4 font-black uppercase tracking-widest text-[10px] disabled:opacity-50">Commit Asset</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const SvgManagerPage = () => {
  const [svgAssets, setSvgAssets] = useState([]);
  const [categories, setCategories] = useState(["All Assets", "Pillar", "Base", "Dome", "Door", "Decoration", "Patti", "Chaat", "Background"]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Assets');
  const [viewMode, setViewMode] = useState('assets'); // 'assets' or 'categories'
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const [editAsset, setEditAsset] = useState(null);
  const [isAssetModalOpen, setIsAssetModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const { isSuperAdmin } = useAuth();

  useEffect(() => {
    setSvgAssets(DUMMY_SVG_ASSETS);
    setLoading(false);
  }, []);

  const handleAddCategory = (newCat) => {
    if (categories.includes(newCat)) {
      toast.error("Category already exists");
      return;
    }
    // Correctly updating state using functional update to ensure instant UI sync
    setCategories(prev => [...prev, newCat]);
    console.log("Updated Categories:", [...categories, newCat]);
    toast.success(`Category "${newCat}" added instantly`);
  };

  const handleSaveAsset = (formData) => {
    if (editAsset) {
      setSvgAssets(prev => prev.map(item => item.id === editAsset.id ? { ...item, ...formData } : item));
      toast.success('Asset synchronized');
    } else {
      const newAsset = { ...formData, id: Date.now().toString(), createdAt: new Date().toISOString() };
      setSvgAssets(prev => [newAsset, ...prev]);
      toast.success('New blueprint defined');
    }
    setEditAsset(null);
  };

  const handleDelete = useCallback(() => {
    if (deleteId) {
      if (!isSuperAdmin) { toast.error('Security clearance required'); setDeleteId(null); return; }
      setSvgAssets(prev => prev.filter(item => item.id !== deleteId));
      toast.success('Asset purged');
      setDeleteId(null);
    }
  }, [deleteId, isSuperAdmin]);

  const filteredAssets = svgAssets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All Assets' || asset.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 font-inter">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight uppercase">Asset Foundry</h1>
          <p className="text-text-secondary mt-1 font-medium text-sm">Managing the digital blueprint library.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setViewMode(viewMode === 'assets' ? 'categories' : 'assets')} className="btn-secondary flex items-center gap-2 px-6 py-3 text-[10px] font-black uppercase tracking-widest border-white/10">
            {viewMode === 'assets' ? <Squares2X2Icon className="w-5 h-5 text-accent" /> : <FolderIcon className="w-5 h-5 text-accent" />}
            {viewMode === 'assets' ? 'Manage Categories' : 'View Blueprints'}
          </button>
          <button onClick={() => setIsCategoryModalOpen(true)} className="btn-secondary flex items-center gap-2 px-6 py-3 text-[10px] font-black uppercase tracking-widest border-white/10">
            <TagIcon className="w-5 h-5 text-accent" /> + Category
          </button>
          <button onClick={() => { setEditAsset(null); setIsAssetModalOpen(true); }} className="btn-primary flex items-center gap-2 shadow-lg shadow-accent/20 px-6 py-3 text-[10px] font-black uppercase tracking-widest">
            <PlusIcon className="w-5 h-5" /> Define New Asset
          </button>
        </div>
      </div>

      {viewMode === 'assets' ? (
        <div className="space-y-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-hide">
            {categories.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-6 py-3 rounded-2xl text-[9px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${activeCategory === cat ? 'bg-accent text-bg-primary border-accent shadow-lg shadow-accent/20' : 'bg-bg-surface text-text-secondary hover:text-white border-border-subtle hover:border-white/20'}`}>{cat}</button>
            ))}
          </div>
          <div className="relative w-full md:w-96">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary opacity-50" />
            <input type="text" placeholder="Filter Foundry..." className="w-full bg-bg-surface border border-border-subtle text-white rounded-xl pl-10 pr-4 py-3.5 focus:outline-none focus:border-accent transition-all placeholder:text-text-secondary/30" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {loading ? [1, 2, 3, 4, 5].map(i => <div key={i} className="glass-card aspect-square animate-pulse bg-white/5" />) : filteredAssets.length > 0 ? (
              filteredAssets.map((asset) => (
                <div key={asset.id} className={`glass-card group overflow-hidden flex flex-col hover:border-accent/40 transition-all shadow-2xl relative ${!asset.isActive ? 'opacity-60 grayscale' : ''}`}>
                  <button onClick={() => { setSvgAssets(prev => prev.map(a => a.id === asset.id ? {...a, isActive: !a.isActive} : a)); toast.success("Status toggled"); }} className="absolute top-3 right-3 z-10 p-1.5 rounded-lg bg-bg-primary/80 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all">
                    {asset.isActive ? <CheckCircleIcon className="w-4 h-4 text-success" /> : <XCircleIcon className="w-4 h-4 text-danger" />}
                  </button>
                  <div className="aspect-square bg-bg-primary p-10 relative flex items-center justify-center border-b border-white/5">
                    <img src={asset.svgUrl} alt={asset.name} className="max-w-full max-h-full object-contain brightness-0 invert opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
                    <div className="absolute inset-0 bg-bg-surface/80 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <button onClick={() => { setEditAsset(asset); setIsAssetModalOpen(true); }} className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-all"><PencilSquareIcon className="w-5 h-5" /></button>
                      <button onClick={() => setDeleteId(asset.id)} className="p-2.5 rounded-xl bg-white/5 hover:bg-danger/20 text-danger transition-all"><TrashIcon className="w-4 h-4" /></button>
                    </div>
                  </div>
                  <div className="p-4 flex-1">
                    <h3 className="text-white font-black text-[11px] truncate uppercase tracking-wide group-hover:text-accent transition-colors">{asset.name}</h3>
                    <div className="flex items-center justify-between mt-1"><p className="text-text-secondary text-[9px] uppercase font-black tracking-widest opacity-60">{asset.category}</p></div>
                  </div>
                </div>
              ))
            ) : <div className="col-span-full py-20 text-center opacity-30 italic">No blueprints found in Foundry</div>}
          </div>
        </div>
      ) : (
        <div className="space-y-10 animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="flex items-center gap-4 border-b border-white/5 pb-6">
            <Squares2X2Icon className="w-8 h-8 text-accent" />
            <div>
              <h2 className="text-2xl font-black text-white uppercase tracking-tight">System Registry</h2>
              <p className="text-text-secondary text-sm font-medium">All active architectural categories in the ecosystem.</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map((cat, index) => (
              <div key={index} className="glass-card group p-8 flex flex-col items-center justify-center gap-6 hover:border-accent/40 transition-all shadow-2xl relative">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                  <TagIcon className="w-8 h-8" />
                </div>
                <div className="text-center">
                  <h3 className="text-white font-black text-sm uppercase tracking-widest">{cat}</h3>
                  <p className="text-text-secondary text-[10px] font-bold uppercase mt-1 opacity-60">
                    {svgAssets.filter(a => a.category === cat).length} Assets Linked
                  </p>
                </div>
                {cat !== 'All Assets' && (
                  <button 
                    onClick={() => setCategories(prev => prev.filter(c => c !== cat))}
                    className="absolute top-4 right-4 p-2 rounded-lg bg-danger/10 text-danger opacity-0 group-hover:opacity-100 transition-all hover:bg-danger/20"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
            <button 
              onClick={() => setIsCategoryModalOpen(true)}
              className="glass-card border-dashed border-white/10 hover:border-accent/40 hover:bg-accent/5 flex flex-col items-center justify-center p-8 gap-4 group transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                <PlusIcon className="w-6 h-6" />
              </div>
              <span className="text-white font-black text-[10px] uppercase tracking-[0.2em] opacity-40 group-hover:opacity-100">Add Category</span>
            </button>
          </div>
        </div>
      )}

      <AssetFormModal isOpen={isAssetModalOpen} onClose={() => { setIsAssetModalOpen(false); setEditAsset(null); }} onSave={handleSaveAsset} categories={categories} initialData={editAsset} />
      <CategoryModal isOpen={isCategoryModalOpen} onClose={() => setIsCategoryModalOpen(false)} onSave={handleAddCategory} />
      <ConfirmationModal isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Purge Blueprint" message="Are you sure you want to remove this project from the Foundry?" />
    </div>
  );
};

export default SvgManagerPage;
