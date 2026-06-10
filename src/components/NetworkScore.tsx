import { NetworkAnalysis } from '../types.js';
import { Users, BarChart3, HelpCircle, Compass } from 'lucide-react';

interface NetworkScoreProps {
  network: NetworkAnalysis;
}

export default function NetworkScore({ network }: NetworkScoreProps) {
  const score = network?.recommendation_score ?? 0;
  const cColor = score >= 75 ? 'text-brand-cyan border-brand-cyan/20 bg-brand-cyan/10' : score >= 50 ? 'text-amber-400 border-amber-500/20 bg-amber-500/10' : 'text-rose-450 border-rose-500/20 bg-rose-500/10';

  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-7 space-y-6 relative overflow-hidden">
      
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <h3 className="font-display font-medium text-lg text-white flex items-center gap-2">
          Social Reach & Influence
        </h3>
        <span className="px-2 py-0.5 bg-brand-cyan/10 border border-brand-cyan/20 rounded text-[10px] text-brand-cyan font-mono2 font-mono">
          Network signals
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        {/* Estimated reach pill column */}
        <div className="p-5 bg-black/35 border border-white/5 rounded-2xl flex flex-col items-center justify-center text-center space-y-2">
          <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-cyan">
            <Users className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-white/40 block">Total Reach Scale</span>
            <span className="font-display font-light text-2xl text-white tracking-tight">
              {network?.estimated_reach || '15,000+ contacts'}
            </span>
          </div>
        </div>

        {/* Small ring column */}
        <div className="p-5 bg-black/35 border border-white/5 rounded-2xl flex flex-col items-center justify-center text-center space-y-2">
          <div className="w-10 h-10 rounded-full bg-brand-cyan/10 flex items-center justify-center text-brand-cyan">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-white/40 block">Testimonials Score</span>
            <span className={`text-sm font-semibold font-mono ${cColor} border py-1 px-3 rounded-full inline-block mt-1`}>
              {score} / 100
            </span>
          </div>
        </div>

        {/* Dynamic tips section */}
        <div className="space-y-3 md:col-span-1">
          <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-white/40 block flex items-center gap-1 font-sans">
            <Compass className="w-3.5 h-3.5" /> Networking Directives
          </span>
          <ul className="space-y-2">
            {network?.networking_tips && network.networking_tips.length > 0 ? (
              network.networking_tips.map((tip, idx) => (
                <li key={idx} className="text-xs text-white/60 font-sans leading-relaxed list-disc list-inside font-light">
                  {tip}
                </li>
              ))
            ) : (
              <li className="text-xs text-white/30 italic">No networking suggestions parsed.</li>
            )}
          </ul>
        </div>
      </div>

    </div>
  );
}
