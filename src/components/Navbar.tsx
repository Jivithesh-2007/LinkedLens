import { useStore } from '../store/useStore.js';
import { Mail, LogOut, History, LineChart, Cpu, Key, HelpCircle } from 'lucide-react';

interface NavbarProps {
  currentView: 'landing' | 'login' | 'register' | 'analyze' | 'dashboard' | 'history';
  onNavigate: (view: 'landing' | 'login' | 'register' | 'analyze' | 'dashboard' | 'history') => void;
}

export default function Navbar({ currentView, onNavigate }: NavbarProps) {
  const { user, clearSession, activeAnalysis } = useStore();

  const handleLogout = () => {
    clearSession();
    onNavigate('landing');
  };

  return (
    <nav className="border-b border-white/10 bg-[#050810]/95 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div 
            onClick={() => onNavigate(user ? 'analyze' : 'landing')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-[#2563eb] to-[#06b6d4] rounded-lg flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(37,99,235,0.25)]">
              <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-semibold text-lg tracking-tight text-white">
                LinkedLens <span className="font-normal text-white/50">AI</span>
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-2">
            {user ? (
              <>
                <button
                  onClick={() => onNavigate('analyze')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs tracking-wider uppercase font-medium transition-all duration-200 ${
                    currentView === 'analyze'
                      ? 'bg-brand-blue/15 text-brand-cyan border border-brand-cyan/30 font-semibold'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  Analysis
                </button>

                {activeAnalysis && (
                  <button
                    onClick={() => onNavigate('dashboard')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs tracking-wider uppercase font-medium transition-all duration-200 flex items-center gap-1.5 ${
                      currentView === 'dashboard'
                        ? 'bg-brand-cyan/15 text-white border border-brand-cyan/30 font-semibold'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    <LineChart className="w-3.5 h-3.5 text-brand-cyan" />
                    Report
                  </button>
                )}

                <button
                  onClick={() => onNavigate('history')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs tracking-wider uppercase font-medium transition-all duration-200 flex items-center gap-1.5 ${
                    currentView === 'history'
                      ? 'bg-brand-blue/15 text-white border border-brand-blue/30 font-semibold'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  <History className="w-3.5 h-3.5" />
                  History
                </button>

                <div className="h-4 w-[1px] bg-white/10 mx-2 hidden sm:block"></div>

                {/* Profile Widget */}
                <div className="items-center gap-3 pl-2 hidden sm:flex">
                  <div className="flex flex-col text-right">
                    <span className="text-xs font-medium text-white">{user.name}</span>
                    <span className="text-[9px] text-white/40 font-mono">{user.email}</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center font-display font-medium text-xs text-brand-cyan">
                    {user.name[0]?.toUpperCase() || 'U'}
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  title="Sign Out"
                  className="p-2 ml-2 text-white/40 hover:text-red-400 hover:bg-white/5 rounded-lg transition-all duration-200"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => onNavigate('login')}
                  className="px-4 py-1.5 text-sm font-medium text-white/60 hover:text-white transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={() => onNavigate('register')}
                  className="px-4 py-1.5 text-xs tracking-wider uppercase font-medium bg-brand-blue hover:bg-blue-500 text-white rounded-lg transition-all shadow-[0_4px_12px_rgba(37,99,235,0.25)]"
                >
                  Register
                </button>
              </>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
}
