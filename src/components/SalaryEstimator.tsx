import { SalaryEstimate } from '../types.js';
import { IndianRupee, TrendingUp, Sparkles, Star } from 'lucide-react';

interface SalaryEstimatorProps {
  salary: SalaryEstimate;
}

export default function SalaryEstimator({ salary }: SalaryEstimatorProps) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-7 space-y-6">
      
      {/* Header */}
      <div className="border-b border-white/10 pb-3 flex justify-between items-center">
        <h3 className="font-display font-medium text-lg text-white flex items-center gap-2">
          INR Market Value & Upskill Index
        </h3>
        <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded text-[10px] text-emerald-400 font-mono">
          Estimations
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* Min-Max range bar */}
        <div className="space-y-4">
          <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-white/40 block">
            Current Standard Market Estimate
          </span>
          
          <div className="space-y-2">
            <div className="flex justify-between items-end">
              <div className="flex flex-col">
                <span className="text-[10px] text-white/40 font-semibold uppercase">Sector Floor</span>
                <span className="text-sm font-mono font-bold text-white">
                  {salary?.current_market_min_inr || '₹8,00,000'}
                </span>
              </div>
              <div className="flex flex-col text-right">
                <span className="text-[10px] text-white/40 font-semibold uppercase">Sector Ceiling</span>
                <span className="text-sm font-mono font-bold text-white">
                  {salary?.current_market_max_inr || '₹15,00,000'}
                </span>
              </div>
            </div>

            {/* Slider track visualization */}
            <div className="h-3 w-full bg-black/40 border border-white/5 rounded-full relative overflow-hidden flex items-center justify-between">
              {/* Highlight the range bar midsection */}
              <div className="absolute left-[20%] right-[20%] h-full bg-gradient-to-r from-brand-blue to-brand-cyan rounded-full"></div>
              {/* Indicator dot */}
              <div className="absolute left-[50%] w-3.5 h-3.5 rounded-full bg-white border-2 border-brand-cyan shadow-[0_0_10px_rgba(34,211,238,0.5)] transform -translate-x-1/2"></div>
            </div>
            
            <p className="text-[10px] text-white/30 text-center leading-relaxed font-light">
              Based on active listings, location clusters, and peer profiles analyzed.
            </p>
          </div>
        </div>

        {/* Potential salary after upskill card */}
        <div className="p-5 bg-white/5 border border-white/10 rounded-2xl relative overflow-hidden group hover:border-emerald-500/30 transition-all duration-300">
          <div className="absolute -right-8 -bottom-8 w-20 h-20 bg-emerald-500/5 rounded-full filter blur-xl group-hover:bg-emerald-500/10 transition-colors duration-500"></div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-450 shrink-0">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div className="space-y-1.5 flex-1 w-full min-w-0">
              <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-white/40 block">
                Peak Potential after Upskilling
              </span>
              <span className="font-display font-light text-2xl text-emerald-400 tracking-tight block">
                {salary?.potential_after_upskill_inr || '₹22,00,000'}
              </span>
              
              {/* Top paying skills badges list */}
              {salary?.top_paying_skills && salary.top_paying_skills.length > 0 && (
                <div className="pt-2.5 space-y-1.5">
                  <span className="text-[9px] uppercase font-mono text-white/40 font-bold block flex items-center gap-1.5">
                    <Star className="w-3 h-3 text-brand-cyan" /> Premium Skill Amplifiers:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {salary.top_paying_skills.map((skill, sIdx) => (
                      <span 
                        key={sIdx}
                        className="bg-black/40 border border-white/10 text-[9px] px-2 py-0.5 rounded text-brand-cyan font-mono"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
