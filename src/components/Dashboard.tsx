import { useStore } from '../store/useStore.js';
import ScoreRing from './ScoreRing.js';
import ScoreBreakdown from './ScoreBreakdown.js';
import StrengthBadges from './StrengthBadges.js';
import SkillGapGrid from './SkillGapGrid.js';
import CareerPathCards from './CareerPathCards.js';
import KeywordOptimizer from './KeywordOptimizer.js';
import NetworkScore from './NetworkScore.js';
import SalaryEstimator from './SalaryEstimator.js';
import RewriteSuggestion from './RewriteSuggestion.js';
import CompetitorComparison from './CompetitorComparison.js';
import ImprovementList from './ImprovementList.js';

import { Sparkles, Activity, Compass, AlertCircle, ArrowLeft, ArrowUpRight, CheckCircle2, BookmarkCheck, Search, ShieldCheck } from 'lucide-react';

interface DashboardProps {
  onNavigate: (view: 'landing' | 'login' | 'register' | 'analyze' | 'dashboard' | 'history') => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const { activeAnalysis, user } = useStore();

  if (!activeAnalysis) {
    return (
      <div className="max-w-xl mx-auto text-center py-20 px-4 space-y-6 animate-fade-in font-sans">
        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/45 mx-auto">
          <AlertCircle className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h3 className="font-display font-medium text-xl text-white">No Active Audit Loaded</h3>
          <p className="text-xs text-white/40 leading-relaxed font-light">
            Please run a profile scan under the analyze section, or load a prior record from your history view.
          </p>
        </div>
        <button
          onClick={() => onNavigate('analyze')}
          className="px-5 py-2.5 bg-brand-blue hover:bg-blue-600 font-display font-medium text-xs text-white rounded-xl transition-all shadow-md cursor-pointer"
        >
          Evaluate Profile Now
        </button>
      </div>
    );
  }

  const { result, inputType, inputValue } = activeAnalysis;

  // Custom static times for modern Quick Wins list items (e.g. '5 min fix')
  const timeLabels = ['3 min fix', '5 min fix', '7 min fix', '4 min fix', '6 min fix'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fade-in font-sans">
      
      {/* Top Breadcrumb & Metadata bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-5">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onNavigate('analyze')}
            className="p-2 border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 rounded-xl text-white/60 hover:text-white transition-all cursor-pointer"
            title="Back to Scan Tool"
          >
            <ArrowLeft className="w-4.5 h-4.5" />
          </button>
          
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display font-medium text-xl text-white tracking-tight">
                Profile Optimization Report
              </h2>
              <span className="px-2 py-0.5 bg-brand-blue/10 border border-brand-blue/20 rounded text-[9px] text-brand-cyan font-mono uppercase font-bold tracking-wider">
                AUDIT REPORT
              </span>
            </div>
            <p className="text-[11px] text-white/45">
              Analyzing: <span className="font-mono text-brand-cyan font-semibold block sm:inline">{inputValue}</span>
            </p>
          </div>
        </div>

        <div className="text-xs font-mono text-white/40 bg-black/40 px-3.5 py-1.5 border border-white/10 rounded-xl">
          Client Session: <span className="text-white font-medium">{user?.name || 'Active Auditor'}</span>
        </div>
      </div>

      {/* ========================================================= */}
      {/* SECTION 1: HERO SCORE SECTION */}
      {/* ========================================================= */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Score Ring Display */}
        <div className="lg:col-span-4 h-full animate-fade-in">
          <ScoreRing score={result?.overall_score ?? 0} grade={result?.profile_grade ?? 'B'} />
        </div>

        {/* AI Summary and Metadata description */}
        <div className="lg:col-span-8 bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#22d3ee] font-bold block flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-brand-cyan animate-pulse" /> LinkedLens Strategic Summary
            </span>

            <p className="font-display font-light text-lg sm:text-xl text-white leading-relaxed">
              {result?.summary || 'LinkedIn assessment summary loading.'}
            </p>

            <div className="p-4 bg-black/35 border border-white/5 rounded-2xl text-xs text-white/60 leading-relaxed font-sans max-w-2xl">
              <span className="font-bold text-white block mb-0.5">Analyst Recommendation Memo</span>
              Review the detailed diagnostics report below to address structural flaws, optimize keywords to pass applicant scanners, and leverage dynamic copywriting re-writes.
            </div>
          </div>

          <div className="text-[10px] text-white/30 font-mono uppercase tracking-widest flex items-center gap-2 select-none border-t border-white/10 pt-4">
            <Activity className="w-4 h-4 text-brand-cyan" /> Continuous evaluation pipeline active
          </div>
        </div>

      </section>

      {/* Horizontal categories breakdown barchart */}
      <section>
        <ScoreBreakdown breakdown={result?.score_breakdown} />
      </section>

      {/* ========================================================= */}
      {/* SECTION 2: STRENGTHS */}
      {/* ========================================================= */}
      <section>
        <StrengthBadges strengths={result?.strengths} />
      </section>

      {/* ========================================================= */}
      {/* SECTION 3: SKILL GAP ANALYSIS */}
      {/* ========================================================= */}
      <section>
        <SkillGapGrid gaps={result?.skill_gaps} />
      </section>

      {/* ========================================================= */}
      {/* SECTION 4: CAREER PATH RECOMMENDATIONS */}
      {/* ========================================================= */}
      <section>
        <CareerPathCards paths={result?.career_paths} />
      </section>

      {/* ========================================================= */}
      {/* SECTION 5: KEYWORD OPTIMIZER (ATS Section) */}
      {/* ========================================================= */}
      <section>
        <KeywordOptimizer keywords={result?.keyword_optimization} />
      </section>

      {/* ========================================================= */}
      {/* SECTION 6: NETWORK ANALYSIS */}
      {/* ========================================================= */}
      <section>
        <NetworkScore network={result?.network_analysis} />
      </section>

      {/* ========================================================= */}
      {/* SECTION 7: SALARY ESTIMATOR */}
      {/* ========================================================= */}
      <section>
        <SalaryEstimator salary={result?.salary_estimate} />
      </section>

      {/* ========================================================= */}
      {/* SECTION 8: HEADLINE & ABOUT REWRITER */}
      {/* ========================================================= */}
      <section>
        <RewriteSuggestion headline={result?.headline_rewrite} about={result?.about_rewrite} />
      </section>

      {/* ========================================================= */}
      {/* SECTION 9: COMPETITOR COMPARISON */}
      {/* ========================================================= */}
      <section>
        <CompetitorComparison comparison={result?.competitor_comparison} />
      </section>

      {/* ========================================================= */}
      {/* SECTION 10: QUICK WINS */}
      {/* ========================================================= */}
      <section className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-7 space-y-5">
        <div className="border-b border-white/10 pb-3 flex justify-between items-center">
          <h3 className="font-display font-medium text-lg text-white flex items-center gap-2">
            Instant Checkpoint Checklist
          </h3>
          <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 rounded text-[10px] text-amber-400 font-mono">
            Quick Wins
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {result?.quick_wins && result.quick_wins.length > 0 ? (
            result.quick_wins.map((win, idx) => {
              // Extract unique label or default
              const label = timeLabels[idx] || '5 min fix';
              return (
                <div 
                  key={idx}
                  className="p-4 bg-black/35 border border-white/5 hover:border-white/10 rounded-2xl flex items-center justify-between gap-4 transition-all duration-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-7.5 h-7.5 rounded-lg bg-emerald-500/10 border border-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                      <BookmarkCheck className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-semibold text-white/70 font-sans leading-relaxed">
                      {win}
                    </span>
                  </div>

                  <span className="bg-white/5 border border-white/10 text-[9px] px-2 py-0.5 rounded text-amber-400 font-mono shrink-0">
                    {label}
                  </span>
                </div>
              );
            })
          ) : (
            <div className="col-span-2 text-center py-4 text-white/30 text-xs">No immediate quick win tasks computed.</div>
          )}
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 11: LINKEDIN SEO TIPS */}
      {/* ========================================================= */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <h3 className="font-display font-medium text-lg text-white flex items-center gap-2">
            Search Visibility Strategies
          </h3>
          <span className="px-2 py-0.5 bg-brand-cyan/10 border border-brand-cyan/20 rounded text-[10px] text-brand-cyan font-mono">
            SEO tips
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {result?.linkedin_seo_tips && result.linkedin_seo_tips.length > 0 ? (
            result.linkedin_seo_tips.map((tip, idx) => (
              <div 
                key={idx}
                className="p-5 bg-gradient-to-br from-white/5 to-black/20 border border-white/10 rounded-2xl flex flex-col justify-between space-y-3 relative overflow-hidden group hover:border-brand-blue/30 transition-all duration-200"
              >
                <div className="absolute right-0 bottom-0 px-2 py-0.5 bg-black/40 border-l border-t border-white/10 text-[8px] tracking-widest text-[#22d3ee]/60 font-mono uppercase scale-90 rounded-tl">SEO TIP</div>
                <div className="space-y-2 font-sans">
                  <div className="w-8.5 h-8.5 rounded-lg bg-brand-cyan/10 flex items-center justify-center text-brand-cyan shadow-[0_0_10px_rgba(6,182,212,0.05)]">
                    <Search className="w-4 h-4" />
                  </div>
                  <p className="text-xs text-white/70 leading-relaxed font-semibold">
                    {tip}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-3 text-center py-4 text-white/30 text-xs">Optimizations complete. No SEO recommendations required.</div>
          )}
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 12: IMPROVEMENT PRIORITY LIST */}
      {/* ========================================================= */}
      <section>
        <ImprovementList improvements={result?.improvements} />
      </section>

    </div>
  );
}
