import React from 'react';
import { ExclamationTriangleIcon, XMarkIcon } from '@heroicons/react/24/outline';

const ConfirmationModal = ({ isOpen, onClose, onConfirm, title, message }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="glass-card w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-300 shadow-[0_0_50px_rgba(239,68,68,0.15)]">
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ExclamationTriangleIcon className="w-6 h-6 text-danger" />
            <h2 className="text-lg font-black text-white uppercase tracking-tight">{title}</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/10 text-text-secondary transition-colors">
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>
        <div className="p-8">
          <p className="text-text-secondary font-medium leading-relaxed">
            {message}
          </p>
          <div className="mt-10 flex gap-4">
            <button 
              className="flex-1 btn-secondary py-4 font-black uppercase tracking-widest text-[10px]"
              onClick={onClose}
            >
              Cancel
            </button>
            <button 
              className="flex-1 bg-danger hover:bg-danger/80 text-white font-black py-4 rounded-xl uppercase tracking-widest text-[10px] transition-all shadow-lg shadow-danger/20 transform active:scale-95"
              onClick={() => {
                onConfirm();
                onClose();
              }}
            >
              Confirm Purge
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
