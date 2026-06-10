import React, { useState } from 'react';
import { useStore } from '../store/useStore.js';
import { Mail, Key, User as UserIcon, Sparkles, Loader2 } from 'lucide-react';

interface RegisterProps {
  onNavigate: (view: 'landing' | 'login' | 'register' | 'analyze' | 'dashboard' | 'history') => void;
}

export default function Register({ onNavigate }: RegisterProps) {
  const { setSession } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password) {
      setError('All fields are required.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters in size.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Registration failed.');
      }

      setSession(data.user, data.token);
      onNavigate('analyze');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[240px] h-[240px] bg-brand-blue/10 rounded-full blur-[80px] opacity-35 pointer-events-none"></div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-1.5 border-b border-white/10 pb-5">
          <h2 className="font-display font-medium text-2xl text-white">Register</h2>
          <p className="text-xs text-white/40">Create your account to unlock lifetime history tracking.</p>
        </div>

        {error && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl text-center leading-normal">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name Field */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-white/40">
              Full Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                <UserIcon className="w-4 h-4" />
              </div>
              <input
                type="text"
                required
                disabled={loading}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full pl-10 pr-4 py-3 bg-black/40 border border-white/10 focus:border-brand-cyan rounded-xl text-sm placeholder-white/20 text-white outline-none transition-all"
              />
            </div>
          </div>

          {/* Email Field */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-white/40">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                required
                disabled={loading}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                className="w-full pl-10 pr-4 py-3 bg-black/40 border border-white/10 focus:border-brand-cyan rounded-xl text-sm placeholder-white/20 text-white outline-none transition-all"
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-white/40">
              Passphrase Key
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                <Key className="w-4 h-4" />
              </div>
              <input
                type="password"
                required
                disabled={loading}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-black/40 border border-white/10 focus:border-brand-cyan rounded-xl text-sm placeholder-white/20 text-white outline-none transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-brand-blue hover:bg-blue-600 disabled:bg-white/5 disabled:text-white/20 text-white rounded-xl text-sm font-display font-medium flex items-center justify-center gap-1.5 shadow-lg shadow-blue-600/10 hover:shadow-blue-600/20 transition-all cursor-pointer"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>Create Free Account</span>
          </button>
        </form>

        <p className="text-xs text-white/40 text-center">
          Already have an account?{' '}
          <button
            onClick={() => onNavigate('login')}
            className="text-brand-cyan hover:text-cyan-300 underline font-bold cursor-pointer"
          >
            Sign In
          </button>
        </p>

      </div>
    </div>
  );
}
