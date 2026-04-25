import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-hot-toast';

const SignupPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await signup(email, password, name);
      toast.success('Admin account created! Awaiting verification.');
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
      toast.error(error.message || 'Failed to create account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-primary relative overflow-hidden font-inter">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -right-[5%] w-[50%] h-[50%] bg-accent/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-[10%] -left-[5%] w-[40%] h-[40%] bg-accent/5 rounded-full blur-[100px]" />
      </div>

      <div className="w-full max-w-lg relative z-10 p-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/20 border border-accent/20 mb-6 shadow-xl">
            <span className="text-3xl">🏛️</span>
          </div>
          <h1 className="text-3xl font-black text-white tracking-tighter uppercase">Admin Registry</h1>
          <p className="text-text-secondary mt-1">Request access to the Temple Console</p>
        </div>

        <div className="glass-card p-10 shadow-2xl border-white/5">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] ml-1">Full Name</label>
              <input
                type="text"
                required
                className="w-full input-field py-4"
                placeholder="Ex: Junaid Shaikh"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] ml-1">Work Email</label>
              <input
                type="email"
                required
                className="w-full input-field py-4"
                placeholder="admin@templedesigner.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] ml-1">Console Password</label>
              <input
                type="password"
                required
                className="w-full input-field py-4"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-4 mt-4 font-black uppercase tracking-[0.2em] shadow-lg shadow-accent/20 flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Register as Admin'}
              {!loading && <span className="text-xl">→</span>}
            </button>
          </form>

          <div className="mt-8 text-center pt-6 border-t border-white/5">
            <p className="text-sm text-text-secondary">
              Already have an account? <Link to="/login" className="text-accent font-bold hover:underline">Login Console</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
