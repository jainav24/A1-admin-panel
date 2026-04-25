import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-hot-toast';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, isAdmin } = useAuth();
  const navigate = useNavigate();

  // If already logged in as admin, redirect to dashboard
  if (isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await login(email, password);
      toast.success('Welcome back, Admin!');
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
      toast.error(error.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-primary relative overflow-hidden font-inter">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-accent/10 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] bg-accent/5 rounded-full blur-[150px]" />
        <div className="absolute top-[40%] left-[20%] w-[30%] h-[30%] bg-accent/5 rounded-full blur-[100px]" />
      </div>

      <div className="w-full max-w-lg relative z-10 p-6">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 mb-8 shadow-2xl shadow-accent/10 transform hover:rotate-6 transition-transform duration-500">
            <span className="text-4xl">🏛️</span>
          </div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight mb-3">
            A1 Temple <span className="text-accent">Admin</span>
          </h1>
          <p className="text-text-secondary text-lg">Management Console v1.0</p>
        </div>

        <div className="glass-card p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-white/10 animate-slide-up">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-text-secondary uppercase tracking-wider ml-1">Email Address</label>
              <div className="relative group">
                <input
                  type="email"
                  required
                  className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-5 py-4 focus:outline-none focus:border-accent focus:bg-white/10 transition-all duration-300 placeholder:text-white/20"
                  placeholder="admin@templedesigner.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <div className="absolute inset-0 rounded-xl bg-accent/5 opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-text-secondary uppercase tracking-wider ml-1">Secure Password</label>
              <div className="relative group">
                <input
                  type="password"
                  required
                  className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-5 py-4 focus:outline-none focus:border-accent focus:bg-white/10 transition-all duration-300 placeholder:text-white/20"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <div className="absolute inset-0 rounded-xl bg-accent/5 opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-accent to-accent-hover hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] text-bg-primary font-black py-4 px-6 rounded-xl transition-all duration-300 transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest text-sm flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-bg-primary/30 border-t-bg-primary rounded-full animate-spin" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>Initialize Console</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </>
              )}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-white/5 flex items-center justify-between text-[11px] font-bold text-text-secondary uppercase tracking-widest">
            <span>Encrypted Tunnel</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span>Security Active</span>
            </div>
          </div>
        </div>

        <p className="mt-12 text-center text-sm text-text-secondary/50 font-medium animate-fade-in">
          &copy; 2024 Temple Designer App &bull; Authorized Personnel Only
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
