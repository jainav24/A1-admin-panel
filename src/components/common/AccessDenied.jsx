import React from 'react';
import { ShieldExclamationIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';

const AccessDenied = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center font-inter p-6 text-center">
      <div className="w-24 h-24 rounded-3xl bg-danger/10 border border-danger/20 flex items-center justify-center text-danger mb-8 animate-bounce">
        <ShieldExclamationIcon className="w-12 h-12" />
      </div>
      <h1 className="text-4xl font-black text-white uppercase tracking-tighter mb-4">Insufficient Authority</h1>
      <p className="text-text-secondary max-w-md mx-auto mb-10 font-medium">
        This section is restricted to <span className="text-accent font-black">Super Admins</span> only. Your current clearance level does not permit entry to this high-security registry.
      </p>
      <button 
        onClick={() => navigate('/dashboard')}
        className="btn-secondary px-8 py-4 flex items-center gap-3 font-black uppercase tracking-widest text-[10px]"
      >
        <ArrowLeftIcon className="w-4 h-4" />
        Return to Command Center
      </button>
    </div>
  );
};

export default AccessDenied;
