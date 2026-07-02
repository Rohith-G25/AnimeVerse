import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogIn, UserPlus, Mail, Lock, User, Eye, EyeOff, ShieldCheck } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  
  // Form states
  const [email, setEmail] = useState('');
  const [username] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Redirect target
  const from = (location.state as any)?.from || '/';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all required fields.');
      return;
    }
    
    if (activeTab === 'register' && !fullName) {
      setError('Please provide your full name.');
      return;
    }

    setLoading(true);

    // Mock network request delay
    setTimeout(() => {
      setLoading(false);
      const mockUser = {
        fullName: activeTab === 'register' ? fullName : 'Anime Pioneer',
        username: username || email.split('@')[0],
        email: email
      };
      
      localStorage.setItem('animeverse_user', JSON.stringify(mockUser));
      // Notify components about user login
      window.dispatchEvent(new Event('auth-status-changed'));
      navigate(from, { replace: true });
    }, 1200);
  };

  return (
    <div className="w-full min-h-[80vh] flex items-center justify-center px-6 py-12 relative overflow-hidden bg-dark-950">
      
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-anime-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-anime-accent/5 blur-3xl pointer-events-none" />

      <motion.div 
        className="w-full max-w-md rounded-3xl glass-card border border-white/10 p-8 shadow-2xl relative z-10 hover:shadow-glow transition-all duration-500"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 100, damping: 15 }}
      >
        {/* Top Branding Section */}
        <div className="flex flex-col items-center text-center gap-3 mb-8">
          <div className="w-14 h-14 rounded-2xl overflow-hidden flex items-center justify-center border border-anime-primary shadow-glow">
            <img src="/logo.jpg" alt="AnimeVerse Logo" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-xl font-black uppercase text-white tracking-widest">
              Anime<span className="text-anime-primary text-glow">Verse</span>
            </h1>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-neutral-500 mt-0.5 block">
              Gateway Access Point
            </span>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-2 p-1.5 bg-dark-900/80 rounded-2xl border border-white/5 mb-8">
          <button
            onClick={() => {
              setActiveTab('login');
              setError('');
            }}
            className={`py-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
              activeTab === 'login'
                ? 'bg-gradient-to-r from-anime-primary to-anime-accent text-dark-950 shadow-glow'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <LogIn className="w-4 h-4" /> Sign In
          </button>
          
          <button
            onClick={() => {
              setActiveTab('register');
              setError('');
            }}
            className={`py-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
              activeTab === 'register'
                ? 'bg-gradient-to-r from-anime-primary to-anime-accent text-dark-950 shadow-glow'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <UserPlus className="w-4 h-4" /> Register
          </button>
        </div>

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {error && (
            <motion.div 
              className="p-3.5 rounded-xl border border-red-500/20 bg-red-950/20 text-red-400 text-xs font-semibold"
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
            >
              {error}
            </motion.div>
          )}

          {activeTab === 'register' && (
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Full Name</label>
              <div className="relative flex items-center">
                <User className="absolute left-4 w-4 h-4 text-neutral-500" />
                <input
                  type="text"
                  placeholder="E.g., Priya Sharma"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-dark-900/60 border border-white/10 focus:border-anime-primary rounded-xl py-3 pl-11 pr-4 text-xs text-white focus:outline-none transition-colors"
                />
              </div>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Email Address</label>
            <div className="relative flex items-center">
              <Mail className="absolute left-4 w-4 h-4 text-neutral-500" />
              <input
                type="email"
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-dark-900/60 border border-white/10 focus:border-anime-primary rounded-xl py-3 pl-11 pr-4 text-xs text-white focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Password</label>
            <div className="relative flex items-center">
              <Lock className="absolute left-4 w-4 h-4 text-neutral-500" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-dark-900/60 border border-white/10 focus:border-anime-primary rounded-xl py-3 pl-11 pr-12 text-xs text-white focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 text-neutral-500 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {activeTab === 'login' && (
            <div className="flex items-center justify-between text-[10px] text-neutral-400 font-bold uppercase tracking-wide mt-1">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" className="accent-anime-primary rounded border-white/10" />
                <span>Remember me</span>
              </label>
              <a href="#" className="hover:text-anime-primary transition-colors">Forgot password?</a>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 mt-4 rounded-xl bg-gradient-to-r from-anime-primary to-anime-accent text-dark-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-95 hover:scale-[1.01] hover:shadow-glow transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-dark-950 border-t-transparent rounded-full animate-spin" />
            ) : activeTab === 'login' ? (
              <>
                <LogIn className="w-4 h-4" /> Sign In
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4" /> Create Account
              </>
            )}
          </button>
        </form>

        {/* Footer Disclaimer */}
        <div className="flex items-center gap-2 justify-center mt-8 pt-6 border-t border-white/5 text-[9px] text-neutral-500 leading-normal text-center">
          <ShieldCheck className="w-4 h-4 text-anime-primary flex-shrink-0" />
          <span>By signing in, you access synced local wishlists. Guest search is active by default.</span>
        </div>
      </motion.div>
    </div>
  );
}
