import React from 'react';

const LoadingScreen = () => {
  return (
    <div className="min-h-screen bg-bg-primary flex flex-col items-center justify-center font-inter">
      <div className="relative">
        <div className="w-24 h-24 rounded-3xl border-2 border-accent/20 border-t-accent animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl animate-pulse">🏛️</span>
        </div>
      </div>
      <div className="mt-8 text-center">
        <h2 className="text-white font-black uppercase tracking-[0.3em] text-sm mb-2">Initializing Console</h2>
        <p className="text-text-secondary text-[10px] font-bold uppercase tracking-widest animate-pulse">Synchronizing with Firebase Core...</p>
      </div>
    </div>
  );
};

export default LoadingScreen;
