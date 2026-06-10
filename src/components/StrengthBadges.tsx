import { Strength } from '../types.js';
import { ShieldCheck, Award, Zap, BadgeHelp } from 'lucide-react';

interface StrengthBadgesProps {
  strengths: Strength[];
}

export default function StrengthBadges({ strengths }: StrengthBadgesProps) {
  // Simple icon array to assign dynamically
  const icons = [Award, ShieldCheck, Zap];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 border-b border-white/10 pb-3">
        <h3 className="font-display font-medium text-lg text-white flex items-center gap-2">
          Validated Profile Assets
        </h3>
        <span className="px-2 py-0.5 bg-brand-cyan/10 border border-brand-cyan/20 rounded text-[10px] text-brand-cyan font-mono">
          Strengths
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {strengths && strengths.length > 0 ? (
          strengths.map((str, index) => {
            const Icon = icons[index % icons.length] || BadgeHelp;
            return (
              <div 
                key={index} 
                className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-brand-blue/30 transition-all duration-300 relative overflow-hidden group"
              >
                {/* Visual hover background flare */}
                <div className="absolute -right-8 -top-8 w-16 h-16 bg-brand-blue/5 rounded-full filter blur-xl group-hover:bg-brand-blue/10 group-hover:scale-150 transition-all duration-500"></div>
                
                <div className="flex items-start gap-3.5 relative">
                  <div className="w-9 h-9 rounded-xl bg-brand-cyan/10 border border-brand-cyan/10 flex items-center justify-center text-brand-cyan shrink-0 shadow-[0_0_12px_rgba(6,182,212,0.05)]">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-white group-hover:text-brand-cyan transition-colors duration-200">
                      {str.title}
                    </h4>
                    <p className="text-xs text-white/40 leading-relaxed font-sans font-light">
                      {str.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-3 text-center py-6 text-white/40 text-sm">
            No profile strengths detected. Re-evaluate using full text inputs.
          </div>
        )}
      </div>
    </div>
  );
}
