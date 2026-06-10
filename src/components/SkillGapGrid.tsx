import { SkillGap } from '../types.js';
import { Target, BookOpen, AlertTriangle, ArrowUpRight } from 'lucide-react';

interface SkillGapGridProps {
  gaps: SkillGap[];
}

export default function SkillGapGrid({ gaps }: SkillGapGridProps) {
  // Sort priority helper high -> medium -> low
  const priorityScores: Record<string, number> = { high: 3, medium: 2, low: 1 };
  const sortedGaps = [...(gaps || [])].sort((a, b) => {
    const scoreA = priorityScores[a.priority ?? 'low'] || 0;
    const scoreB = priorityScores[b.priority ?? 'low'] || 0;
    return scoreB - scoreA;
  });

  const getPriorityBadgeStyles = (priority: 'high' | 'medium' | 'low') => {
    switch (priority) {
      case 'high':
        return 'bg-rose-550/10 border-rose-500/20 text-rose-400';
      case 'medium':
        return 'bg-amber-500/10 border-amber-500/20 text-amber-400';
      default:
        return 'bg-sky-500/10 border-sky-500/20 text-sky-400';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 border-b border-white/10 pb-3">
        <h3 className="font-display font-medium text-lg text-white flex items-center gap-2">
          Professional Skill Gaps
        </h3>
        <span className="px-2 py-0.5 bg-rose-500/10 border border-rose-500/25 rounded text-[10px] text-rose-400 font-mono">
          Priority-Scaled
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {sortedGaps && sortedGaps.length > 0 ? (
          sortedGaps.map((gap, index) => {
            const badgeClasses = getPriorityBadgeStyles(gap.priority);
            return (
              <div 
                key={index}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-brand-blue/30 transition-all duration-300 relative group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Top line with title and priority badge */}
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8.5 h-8.5 rounded-lg bg-rose-500/10 border border-white/5 flex items-center justify-center text-rose-400 shrink-0">
                        <Target className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-bold text-white">
                        {gap.skill}
                      </span>
                    </div>
                    <span className={`px-2.5 py-0.5 border rounded-full text-[10px] font-mono capitalize tracking-wide font-medium ${badgeClasses}`}>
                      {gap.priority} Priority
                    </span>
                  </div>

                  {/* Why it matters */}
                  <div className="p-3 bg-black/35 border border-white/5 rounded-xl flex gap-2.5 items-start">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-white/40 block mb-0.5">Impact Vector</span>
                      <p className="text-xs text-white/60 font-sans leading-relaxed font-light">
                        {gap.reason}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Recommended resource listing */}
                {gap.resources && gap.resources.length > 0 && (
                  <div className="mt-4 pt-3.5 border-t border-white/10">
                    <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-white/40 block mb-2 flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5" /> Approved Education Channels
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {gap.resources.map((link, lIdx) => {
                        // Generate dynamic clickable text based on the string value
                        const label = link.toLowerCase().includes('coursera') ? 'Coursera Index' :
                                      link.toLowerCase().includes('udemy') ? 'Udemy Program' :
                                      link.toLowerCase().includes('roadmap') ? 'System Roadmap' : 'Study Resource';

                        return (
                          <a
                            key={lIdx}
                            href={link.startsWith('http') ? link : `https://google.com/search?q=${encodeURIComponent(link)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-black/30 border border-white/10 hover:border-brand-blue text-[10px] px-2.5 py-1 text-white/70 hover:text-brand-cyan font-mono font-medium rounded-md flex items-center gap-1 transition-all"
                          >
                            <span>{label}</span>
                            <ArrowUpRight className="w-2.5 h-2.5" />
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="col-span-2 text-center py-6 text-white/40 text-sm">
            Congratulations! No major professional skill bottlenecks detected.
          </div>
        )}
      </div>
    </div>
  );
}
