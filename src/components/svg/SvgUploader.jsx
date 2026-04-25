import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { CloudArrowUpIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { toast } from 'react-hot-toast';
import { useStorage } from '../../hooks/useStorage';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../config/firebase';

const CATEGORIES = [
  { id: 'pillar', name: 'Pillars' },
  { id: 'base', name: 'Base' },
  { id: 'dome', name: 'Domes' },
  { id: 'door', name: 'Doors' },
  { id: 'decoration', name: 'Decorations' },
  { id: 'patti', name: 'Patti' },
  { id: 'chaat', name: 'Chaat' },
  { id: 'background', name: 'Background' }
];

const SvgUploader = ({ onClose, onSuccess }) => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('pillar');
  const [tags, setTags] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { uploadSvg, uploadProgress } = useStorage();

  const onDrop = useCallback((acceptedFiles) => {
    const selectedFile = acceptedFiles[0];
    if (selectedFile && selectedFile.type === 'image/svg+xml') {
      setFile(selectedFile);
      setName(selectedFile.name.replace('.svg', ''));
      
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result);
      reader.readAsText(selectedFile);
    } else {
      toast.error('Please upload a valid SVG file');
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/svg+xml': ['.svg'] },
    multiple: false
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !name) return;

    setLoading(true);
    try {
      const { downloadUrl, filePath } = await uploadSvg(file, category, name);
      
      await addDoc(collection(db, 'svg_components'), {
        name,
        category,
        svgUrl: downloadUrl,
        storagePath: filePath,
        tags: tags.split(',').map(t => t.trim()).filter(t => t !== ''),
        visible: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });

      toast.success('SVG uploaded successfully!');
      onSuccess();
      onClose();
    } catch (error) {
      console.error(error);
      toast.error('Failed to upload SVG');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="glass-card w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-6 border-b border-border-subtle flex items-center justify-between bg-white/5">
          <h2 className="text-xl font-bold text-white">Upload SVG Component</h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/10 text-text-secondary transition-colors">
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              {!preview ? (
                <div 
                  {...getRootProps()} 
                  className={`
                    border-2 border-dashed rounded-2xl aspect-square flex flex-col items-center justify-center gap-4 transition-all cursor-pointer
                    ${isDragActive ? 'border-accent bg-accent/5' : 'border-border-subtle hover:border-accent/40 hover:bg-white/5'}
                  `}
                >
                  <input {...getInputProps()} />
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                    <CloudArrowUpIcon className="w-8 h-8" />
                  </div>
                  <div className="text-center">
                    <p className="text-white font-medium">Click or drag SVG</p>
                    <p className="text-text-secondary text-sm mt-1">SVG files only</p>
                  </div>
                </div>
              ) : (
                <div className="relative border border-border-subtle rounded-2xl aspect-square bg-bg-primary p-8 flex items-center justify-center overflow-hidden group">
                  <div 
                    dangerouslySetInnerHTML={{ __html: preview }} 
                    className="w-full h-full object-contain text-white flex items-center justify-center"
                  />
                  <button 
                    type="button"
                    onClick={() => { setFile(null); setPreview(null); }}
                    className="absolute top-4 right-4 p-2 bg-danger/20 text-danger rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-danger/40"
                  >
                    <XMarkIcon className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1.5">Component Name</label>
                <input
                  type="text"
                  required
                  className="w-full input-field"
                  placeholder="e.g. Ornate Pillar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1.5">Category</label>
                <select
                  className="w-full input-field appearance-none"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1.5">Tags (comma separated)</label>
                <input
                  type="text"
                  className="w-full input-field"
                  placeholder="e.g. golden, luxury, traditional"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                />
              </div>

              {loading && (
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-text-secondary mb-1">
                    <span>Uploading...</span>
                    <span>{Math.round(uploadProgress)}%</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="bg-accent h-full transition-all duration-300" 
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 btn-secondary py-3"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={loading || !file || !name}
              className="flex-1 btn-primary py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Processing...' : 'Upload Component'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SvgUploader;
