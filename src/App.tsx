import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Landing from './components/Landing';
import Login from './components/Login';
import Register from './components/Register';
import Analyze from './components/Analyze';
import Dashboard from './components/Dashboard';
import History from './components/History';
import { useStore } from './store/useStore';
import { Sparkles, Shield, Mail } from 'lucide-react';

export default function App() {
  const { user, token, fetchHistory } = useStore();
  const [currentView, setCurrentView] = useState<'landing' | 'login' | 'register' | 'analyze' | 'dashboard' | 'history'>('landing');

  // Load history data from localStorage if token is active on startup
  useEffect(() => {
    if (token) {
      fetchHistory().catch(console.error);
    }
  }, [token]);

  // Sync routing state based on user presence
  useEffect(() => {
    if (user && currentView === 'landing') {
      setCurrentView('analyze');
    } else if (!user && (currentView === 'analyze' || currentView === 'dashboard' || currentView === 'history')) {
      setCurrentView('landing');
    }
  }, [user]);

  const handleNavigate = (view: 'landing' | 'login' | 'register' | 'analyze' | 'dashboard' | 'history') => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-brand-bg text-[#e0e1e6] flex flex-col justify-between selection:bg-brand-blue/30 selection:text-brand-cyan">
      
      {/* Top Navigation */}
      <Navbar currentView={currentView} onNavigate={handleNavigate} />

      {/* Main Content Area */}
      <main className="flex-grow">
        {currentView === 'landing' && <Landing onNavigate={handleNavigate} />}
        {currentView === 'login' && <Login onNavigate={handleNavigate} />}
        {currentView === 'register' && <Register onNavigate={handleNavigate} />}
        {currentView === 'analyze' && <Analyze onNavigate={handleNavigate} />}
        {currentView === 'dashboard' && <Dashboard onNavigate={handleNavigate} />}
        {currentView === 'history' && <History onNavigate={handleNavigate} />}
      </main>

      {/* Styled Footer */}
      <footer className="border-t border-white/10 bg-black/30 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left space-y-6 sm:space-y-0 sm:flex sm:items-center sm:justify-between text-white/30 text-xs">
          
          <div className="flex flex-col items-center sm:items-start gap-1">
            <span className="font-display font-semibold text-white">LinkedLens &bull; AI Optima</span>
            <span>Unveiling search ranks and profile conversion paths.</span>
          </div>

          <div className="flex flex-wrap gap-4.5 justify-center sm:justify-end text-[10px] uppercase font-mono font-bold tracking-wide text-white/40">
            <div className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-brand-blue/60" />
              <span>Confidential Sandbox Mode</span>
            </div>
            <span>&bull;</span>
            <div className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-brand-cyan/60" />
              <span>Full Stack Node Sandbox</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
