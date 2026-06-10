import { KeywordOptimization } from '../types.js';
import { Target, Search, Eye, AlertCircle, CheckCircle2 } from 'lucide-react';

interface KeywordOptimizerProps {
  keywords: KeywordOptimization;
}

export default function KeywordOptimizer({ keywords }: KeywordOptimizerProps) {
  const score = keywords?.ats_score ?? 0;
  const getScoreColor = (val: number) => {
    if (val >= 80) return { text: 'text-brand-cyan', bg: 'bg-brand-cyan/10', border: 'border-brand-cyan/20', raw: '#22d3ee' };
    if (val >= 60) return { text: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', raw: '#f59e0b' };
    return { text: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/20', raw: '#ef4444' };
  };

  const colors = getScoreColor(score);

  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-7 space-y-6">
      
      {/* Header and ATS score badge */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <h3 className="font-display font-medium text-lg text-white flex items-center gap-2">
            SEO Keywords & ATS Readability
          </h3>
          <p className="text-xs text-white/40 font-light">
            Optimize search ranks against recruitment algorithms and keyword scanners.
          </p>
        </div>

        <div className="inline-flex items-center gap-3 bg-black/45 p-2 rounded-2xl border border-white/10 self-start">
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-white/40 pl-1">
            ATS Score
          </span>
          <div className={`px-3 py-1 font-mono font-bold text-sm border rounded-full ${colors.text} ${colors.bg} ${colors.border}`}>
            {score}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        
        {/* Missing keywords vs Overused filler words */}
        <div className="space-y-5">
          {/* Missing Keywords */}
          <div className="space-y-2.5">
            <span className="text-[10px] uppercase font-mono tracking-widest font-bold text-white/40 block flex items-center gap-1.5 font-sans">
              <Search className="w-4 h-4 text-rose-450" /> Missing High-Impact Keywords
            </span>
            <div className="flex flex-wrap gap-2">
              {keywords?.missing_keywords && keywords.missing_keywords.length > 0 ? (
                keywords.missing_keywords.map((word, idx) => (
                  <span 
                    key={idx} 
                    className="px-2.5 py-1 bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/15 hover:border-rose-500/30 text-rose-300 text-xs font-mono font-semibold rounded-lg transition-all"
                  >
                    + {word}
                  </span>
                ))
              ) : (
                <span className="text-xs text-white/40 font-light">Perfect keyword alignment detected!</span>
              )}
            </div>
          </div>

          {/* Overused Words */}
          <div className="space-y-2.5">
            <span className="text-[10px] uppercase font-mono tracking-widest font-bold text-white/40 block flex items-center gap-1.5 font-sans">
              <AlertCircle className="w-4 h-4 text-amber-500" /> Overused Filler-Words (Recycle)
            </span>
            <div className="flex flex-wrap gap-2">
              {keywords?.overused_words && keywords.overused_words.length > 0 ? (
                keywords.overused_words.map((word, idx) => (
                  <span 
                    key={idx} 
                    className="px-2.5 py-1 bg-amber-500/5 hover:bg-amber-500/10 border border-amber-500/15 hover:border-amber-500/30 text-amber-300 text-xs font-mono rounded-lg transition-all font-medium"
                  >
                    &times; {word}
                  </span>
                ))
              ) : (
                <span className="text-xs text-white/40 font-light">No weak cliché words detected in summaries.</span>
              )}
            </div>
          </div>
        </div>

        {/* ATS Tips List */}
        <div className="p-5 bg-black/35 border border-white/5 rounded-2xl space-y-3.5">
          <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-white/40 block flex items-center gap-1.5 font-sans">
            <Eye className="w-4 h-4 text-brand-cyan" /> Executive Resume Scanner Guide
          </span>
          <ul className="space-y-2.5">
            {keywords?.ats_tips && keywords.ats_tips.length > 0 ? (
              keywords.ats_tips.map((tip, idx) => (
                <li key={idx} className="flex gap-2 items-start text-xs text-white/70 font-light">
                  <CheckCircle2 className="w-4 h-4 text-emerald-450 shrink-0 mt-0.5" />
                  <span className="leading-snug">{tip}</span>
                </li>
              ))
            ) : (
              <li className="text-xs text-white/30 font-light">No scanner optimizations required.</li>
            )}
          </ul>
        </div>

      </div>

    </div>
  );
}
