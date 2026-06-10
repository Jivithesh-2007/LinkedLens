import React, { useState } from 'react';
import { useStore } from '../store/useStore.js';
import { Mail, Key, Sparkles, HelpCircle, Loader2 } from 'lucide-react';

interface LoginProps {
  onNavigate: (view: 'landing' | 'login' | 'register' | 'analyze' | 'dashboard' | 'history') => void;
}

export default function Login({ onNavigate }: LoginProps) {
  const { setSession } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Password Recovery variables
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [recovering, setRecovering] = useState(false);
  const [recoveryCode, setRecoveryCode] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setLoading(true);
    setError('');
    setSuccessMsg('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed. Incorrect email or password.');
      }

      setSession(data.user, data.token);
      onNavigate('analyze');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;

    setRecovering(true);
    setError('');
    setSuccessMsg('');

    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: forgotEmail })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Password recovery failed.');
      }

      if (data.simulatedCode) {
        setRecoveryCode(data.simulatedCode);
        setSuccessMsg(`Simulated Reset Complete! Your temporary login credential code is: ${data.simulatedCode}. (Copied in developers console logs).`);
      } else {
        setSuccessMsg(data.message || 'Check your inbox for a temporary credential code!');
      }
      setShowForgotPassword(false);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setRecovering(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[240px] h-[240px] bg-brand-cyan/10 rounded-full blur-[80px] opacity-35 pointer-events-none"></div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-1.5 border-b border-white/10 pb-5">
          <h2 className="font-display font-medium text-2xl text-white">Sign In</h2>
          <p className="text-xs text-white/40">Sign in to save analyses and access your history index.</p>
        </div>

        {/* Global Error/Success Alert Box */}
        {error && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl text-center leading-normal">
            {error}
          </div>
        )}

        {successMsg && (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl font-bold select-all leading-normal">
            {successMsg}
          </div>
        )}

        {/* Toggle Form Forms */}
        {!showForgotPassword ? (
          <form onSubmit={handleSubmit} className="space-y-5">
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
                  placeholder="name@company.com"
                  className="w-full pl-10 pr-4 py-3 bg-black/40 border border-white/10 focus:border-brand-cyan rounded-xl text-sm placeholder-white/20 text-white outline-none transition-all"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[10px] font-mono font-bold uppercase tracking-widest text-white/40">
                <label>Password</label>
                <button
                  type="button"
                  onClick={() => {
                    setShowForgotPassword(true);
                    setError('');
                    setSuccessMsg('');
                  }}
                  className="text-brand-cyan hover:text-cyan-300 font-bold underline cursor-pointer lowercase"
                >
                  forgot password?
                </button>
              </div>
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

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-brand-blue hover:bg-blue-600 disabled:bg-white/5 disabled:text-white/20 text-white rounded-xl text-sm font-display font-medium flex items-center justify-center gap-1.5 shadow-lg shadow-blue-600/10 transition-all cursor-pointer"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>Sign In</span>
            </button>
          </form>
        ) : (
          /* Forgot Password Card Drawer */
          <form onSubmit={handleForgotPassword} className="space-y-5">
            <div className="space-y-1 bg-white/5 p-3.5 border border-white/10 rounded-xl text-xs text-white/60 leading-relaxed mb-3">
              <span className="font-bold text-white flex items-center gap-1">
                <HelpCircle className="w-4 h-4 text-brand-cyan" /> Temporary Credential Dispatcher
              </span>
              Input your email. We will generate and dispatch a temporary security credential string to allow quick account override.
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-white/40">
                Recovery Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  disabled={recovering}
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-10 pr-4 py-3 bg-black/40 border border-white/10 focus:border-brand-cyan rounded-xl text-sm placeholder-white/20 text-white outline-none transition-all"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={recovering}
                onClick={() => {
                  setShowForgotPassword(false);
                  setError('');
                }}
                className="flex-1 py-3 border border-white/10 hover:bg-white/5 text-white/60 text-xs rounded-xl transition-all cursor-pointer"
              >
                Back To Login
              </button>
              <button
                type="submit"
                disabled={recovering}
                className="flex-1 py-3 bg-brand-cyan hover:bg-cyan-500 text-slate-900 font-bold text-xs rounded-xl flex items-center justify-center gap-1 shadow-lg shadow-cyan-600/10 cursor-pointer"
              >
                {recovering ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
                <span>Dispatch Code</span>
              </button>
            </div>
          </form>
        )}

        {/* Footer Toggle */}
        {!showForgotPassword && (
          <p className="text-xs text-white/40 text-center">
            Don't have an account?{' '}
            <button
              onClick={() => onNavigate('register')}
              className="text-brand-cyan hover:text-cyan-300 underline font-bold cursor-pointer"
            >
              Sign Up
            </button>
          </p>
        )}

      </div>
    </div>
  );
}
