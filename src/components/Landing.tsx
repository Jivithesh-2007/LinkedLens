import { useStore } from '../store/useStore.js';
import { Cpu, ArrowRight, ShieldCheck, Zap, Sparkles, Star, Users } from 'lucide-react';

interface LandingProps {
  onNavigate: (view: 'landing' | 'login' | 'register' | 'analyze' | 'dashboard' | 'history') => void;
}

export default function Landing({ onNavigate }: LandingProps) {
  const { user } = useStore();

  const handleStart = () => {
    if (user) {
      onNavigate('analyze');
    } else {
      onNavigate('register');
    }
  };

  return (
    <div className="space-y-24 py-12">
      
      {/* SECTION 1: HERO SECTION */}
      <section className="text-center space-y-7 max-w-4xl mx-auto px-4 relative mt-8">
        {/* Background glow flares */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[320px] h-[320px] bg-brand-blue/10 rounded-full blur-[100px] opacity-45 pointer-events-none"></div>
        
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-brand-cyan">
          <Sparkles className="w-3.5 h-3.5 text-brand-cyan animate-pulse" />
          <span>v2.5 Release: High-Fidelity Gemini Evaluation</span>
        </div>

        <h1 className="font-display font-normal text-4xl sm:text-5xl md:text-6xl text-white leading-[1.15] tracking-tight">
          Supercharge your LinkedIn profile with <span className="bg-gradient-to-r from-brand-blue to-brand-cyan bg-clip-text text-transparent italic font-serif">Expert AI</span>
        </h1>

        <p className="text-sm sm:text-base text-white/70 max-w-xl mx-auto leading-relaxed font-sans">
          Paste your public profile link or drag your LinkedIn PDF export. Scan, score, discover critical skill gaps, and optimize copying suggestions to double your inbound search queries.
        </p>

        <div className="flex gap-4 justify-center items-center">
          <button
            onClick={handleStart}
            className="px-7 py-3.5 bg-brand-blue hover:bg-blue-700 font-display font-medium text-sm text-white rounded-xl transition-all shadow-[0_4px_20px_rgba(37,99,235,0.25)] flex items-center gap-2 group cursor-pointer"
          >
            <span>Get Started Free</span>
            <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
          </button>
          {!user && (
            <button
              onClick={() => onNavigate('login')}
              className="px-6 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold text-white/80 transition-all cursor-pointer"
            >
              Sign In
            </button>
          )}
        </div>

        {/* Feature quick tags */}
        <div className="flex flex-wrap gap-4.5 justify-center pt-8 text-[11px] font-mono text-white/50">
          <div className="flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-brand-cyan" />
            <span>100% Secure & Confidential</span>
          </div>
          <span className="text-white/20">•</span>
          <div className="flex items-center gap-1">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>Real-time ATS Readability checks</span>
          </div>
          <span className="text-white/20">•</span>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-emerald-450" />
            <span>INR Salary Trajectory Maps</span>
          </div>
        </div>
      </section>

      {/* SECTION 2: HOW IT WORKS */}
      <section className="max-w-5xl mx-auto px-4 space-y-12">
        <div className="text-center space-y-2">
          <h2 className="font-display font-medium text-2xl sm:text-3xl text-white">
            Optimized in 3 Simple Steps
          </h2>
          <p className="text-xs text-white/40">
            No cookie sign-ins or complex logins necessary. High-integrity data processing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
          {/* Card 1 */}
          <div className="p-6 bg-white/5 border border-white/10 rounded-2xl flex flex-col justify-between space-y-4 relative group">
            <div className="absolute top-4 right-4 text-3xl font-bold font-display text-white/10 select-none group-hover:text-brand-blue/30 transition-colors">01</div>
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-cyan">
                <Cpu className="w-4.5 h-4.5" />
              </div>
              <h4 className="text-sm font-bold text-white">Load Profile Dataset</h4>
              <p className="text-xs text-white/60 leading-normal">
                Input your public profile URL or export your PDF archive from settings in seconds and drag it here.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="p-6 bg-[#0a0f1e] border border-brand-blue/30 rounded-2xl flex flex-col justify-between space-y-4 relative group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/10 blur-2xl pointer-events-none"></div>
            <div className="absolute top-4 right-4 text-3xl font-bold font-display text-brand-blue/40 select-none transition-colors">02</div>
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-lg bg-brand-cyan/20 flex items-center justify-center text-brand-cyan">
                <Sparkles className="w-4.5 h-4.5" />
              </div>
              <h4 className="text-sm font-bold text-brand-cyan">LLM Evaluation</h4>
              <p className="text-xs text-white/60 leading-normal">
                Our advanced Gemini pipeline dissects summaries, action verbs, SEO indices, and missing keywords in seconds.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="p-6 bg-white/5 border border-white/10 rounded-2xl flex flex-col justify-between space-y-4 relative group">
            <div className="absolute top-4 right-4 text-3xl font-bold font-display text-white/10 select-none group-hover:text-amber-500/30 transition-colors">03</div>
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white/70">
                <Users className="w-4.5 h-4.5" />
              </div>
              <h4 className="text-sm font-bold text-white">Execute Reconstructs</h4>
              <p className="text-xs text-white/60 leading-normal">
                Deploy high-converting copy, structural rewrites, and instant checkpoints to double recruiter requests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: PREVIEW CHECK CARD */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="p-6 sm:p-8 bg-white/5 border border-white/10 rounded-3xl space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
              <span className="text-[9px] uppercase font-mono text-brand-cyan font-bold tracking-widest block">Audit Dashboard Overview</span>
              <h3 className="font-display font-medium text-xl text-white">Evaluative Report Template Preview</h3>
              <p className="text-xs text-white/40">
                Here is a preview of the metrics processed by LinkedLens upon compilation.
              </p>
            </div>
            
            <button
              onClick={handleStart}
              className="py-2.5 px-5 bg-gradient-to-r from-brand-blue to-brand-cyan hover:from-blue-600 hover:to-cyan-400 rounded-xl text-xs font-bold text-slate-900 transition-all shadow-md flex items-center gap-1 cursor-pointer"
            >
              Analyze Your Profile Now →
            </button>
          </div>

          {/* Quick Mock Cards Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-sans">
            <div className="p-4 bg-black/30 border border-white/5 rounded-2xl text-center space-y-1">
              <span className="text-[28px] font-bold font-display text-brand-cyan block">86%</span>
              <span className="text-[10px] text-white/40 uppercase font-mono font-bold">Overall Score</span>
            </div>
            <div className="p-4 bg-black/30 border border-white/5 rounded-2xl text-center space-y-1">
              <span className="text-[28px] font-bold font-display text-green-450 block">A+</span>
              <span className="text-[10px] text-white/40 uppercase font-mono font-bold">Profile Grade</span>
            </div>
            <div className="p-4 bg-black/30 border border-white/5 rounded-2xl text-center space-y-1">
              <span className="text-[28px] font-bold font-display text-brand-blue block">82%</span>
              <span className="text-[10px] text-white/40 uppercase font-mono font-bold">ATS Readability</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
