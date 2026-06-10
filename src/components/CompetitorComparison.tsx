import { CompetitorComparison as ComparisonType } from '../types.js';
import { Network, UserCheck, ShieldAlert } from 'lucide-react';

interface CompetitorComparisonProps {
  comparison: ComparisonType;
}

export default function CompetitorComparison({ comparison }: CompetitorComparisonProps) {
  const percentile = comparison?.percentile ?? 50;

  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-7 space-y-6">
      
      <div className="border-b border-white/10 pb-3 flex justify-between items-center">
        <h3 className="font-display font-medium text-lg text-white flex items-center gap-2">
          Competitor Benchmark & Standings
        </h3>
        <span className="px-2 py-0.5 bg-brand-cyan/10 border border-brand-cyan/20 rounded text-[10px] text-brand-cyan font-mono">
          Comparisons
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        
        {/* Gauge bar percentile column */}
        <div className="p-5 bg-black/35 border border-white/5 rounded-2xl flex flex-col items-center justify-center text-center space-y-3 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-1">
            <span className="text-[7px] text-brand-cyan border border-brand-cyan/10 font-mono scale-90 rounded">BENCHMARK</span>
          </div>

          <div className="relative w-24 h-24 flex items-center justify-center">
            {/* Pie circle */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="48"
                cy="48"
                r="36"
                className="stroke-black/40"
                strokeWidth="6"
                fill="transparent"
              />
              <circle
                cx="48"
                cy="48"
                r="36"
                stroke="#22d3ee"
                strokeWidth="6"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 36}
                strokeDashoffset={(2 * Math.PI * 36) - (percentile / 100) * (2 * Math.PI * 36)}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
            </svg>
            <span className="absolute font-display font-medium text-xl text-white">
              {percentile}th
            </span>
          </div>
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-white/40 block">
              Market Percentile
            </span>
            <p className="text-[10px] text-white/40 pt-1 font-sans font-light leading-relaxed">
              Standing above {percentile}% of peer profiles in similar departments.
            </p>
          </div>
        </div>

        {/* Level comparison column */}
        <div className="p-5 bg-black/35 border border-white/5 rounded-2xl space-y-3 flex flex-col justify-between h-full">
          <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-white/45 block flex items-center gap-1">
            <UserCheck className="w-4 h-4 text-brand-cyan animate-pulse" /> Tier Assessment
          </span>

          <div className="space-y-1">
            <span className="text-[10px] uppercase text-white/40 font-bold block">Assigned Level</span>
            <span className="font-display font-medium text-sm text-white">
              {comparison?.your_level || 'Senior Professional'}
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] uppercase text-white/40 font-bold block">Target Benchmark Norms</span>
            <p className="text-xs text-white/60 font-sans leading-relaxed font-light">
              {comparison?.typical_profile_at_your_level || 'A well-branded profile with multi-category optimization, standard credentials, and core high income keywords.'}
            </p>
          </div>
        </div>

        {/* Gap Summary column */}
        <div className="p-5 bg-rose-500/5 border border-rose-500/10 rounded-2xl space-y-3 h-full">
          <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-rose-400 block flex items-center gap-1">
            <ShieldAlert className="w-4 h-4" /> Benchmark Gap Summary
          </span>
          <p className="text-xs text-white/60 font-sans leading-relaxed font-light">
            {comparison?.gap_summary || 'Your core competencies align well, but visual presentation, SEO keyword richness, and testimonial density lag behind competitors tier indices.'}
          </p>
        </div>

      </div>

    </div>
  );
}
