import { Improvement } from '../types.js';
import { ShieldAlert, CheckCircle, TrendingUp, AlertOctagon } from 'lucide-react';

interface ImprovementListProps {
  improvements: Improvement[];
}

export default function ImprovementList({ improvements }: ImprovementListProps) {
  // Sort impact: high -> medium -> low
  const impactScore: Record<string, number> = { high: 3, medium: 2, low: 1 };
  const sortedImprovements = [...(improvements || [])].sort((a, b) => {
    const scoreA = impactScore[a.impact ?? 'low'] || 0;
    const scoreB = impactScore[b.impact ?? 'low'] || 0;
    return scoreB - scoreA;
  });

  const getImpactBadgeStyles = (status: 'high' | 'medium' | 'low') => {
    switch (status) {
      case 'high':
        return 'bg-rose-550/10 border-rose-500/20 text-rose-400';
      case 'medium':
        return 'bg-amber-500/10 border-amber-500/20 text-amber-400';
      default:
        return 'bg-brand-cyan/10 border-brand-cyan/20 text-brand-cyan';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <h3 className="font-display font-medium text-lg text-white flex items-center gap-2">
          Step-by-Step Improvement Index
        </h3>
        <span className="px-2 py-0.5 bg-rose-500/10 border border-rose-500/25 rounded text-[10px] text-rose-400 font-mono">
          Highest-Impact First
        </span>
      </div>

      <div className="space-y-4">
        {sortedImprovements && sortedImprovements.length > 0 ? (
          sortedImprovements.map((imp, index) => {
            const badgeClasses = getImpactBadgeStyles(imp.impact);
            return (
              <div 
                key={index} 
                className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-5 hover:border-brand-blue/30 transition-all duration-200 relative group flex flex-col md:flex-row justify-between items-start md:items-center gap-5"
              >
                {/* Visual marker left */}
                <div className={`absolute top-0 bottom-0 left-0 w-1 rounded-l-2xl ${
                  imp.impact === 'high' ? 'bg-rose-500/70' : imp.impact === 'medium' ? 'bg-amber-500/70' : 'bg-brand-cyan/70'
                }`}></div>

                {/* Left block containing details */}
                <div className="space-y-3 flex-1 pl-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="bg-black/40 border border-white/10 text-[10px] px-2.5 py-0.5 font-mono font-bold text-white/50 rounded-md">
                      {imp.section || 'General Section'}
                    </span>
                    <span className={`px-2.5 py-0.5 border rounded-full text-[9px] font-mono capitalize font-medium tracking-wider ${badgeClasses}`}>
                      {imp.impact} Impact
                    </span>
                  </div>

                  <div className="space-y-1.5 font-sans">
                    <div className="flex items-start gap-2 text-white font-semibold text-sm">
                      <AlertOctagon className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                      <span>{imp.issue}</span>
                    </div>
                    <div className="flex items-start gap-2 text-white/70 text-xs pl-7 leading-relaxed font-light">
                      <CheckCircle className="w-4 h-4 text-emerald-450 shrink-0 mt-0.5" />
                      <span>{imp.suggestion}</span>
                    </div>
                  </div>
                </div>

              </div>
            );
          })
        ) : (
          <div className="text-center py-8 text-white/30 text-sm font-light">
            Everything checks out clean! No outstanding issues discovered.
          </div>
        )}
      </div>

    </div>
  );
}
