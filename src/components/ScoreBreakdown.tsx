import { ScoreBreakdown as BreakdownType } from '../types.js';

interface ScoreBreakdownProps {
  breakdown: BreakdownType;
}

export default function ScoreBreakdown({ breakdown }: ScoreBreakdownProps) {
  // Config definitions (category, actual score, max score allowed)
  const items = [
    { label: 'Headline structure', value: breakdown.headline ?? 0, max: 15, desc: 'Professional impact, keywords & brand' },
    { label: 'About section story', value: breakdown.about_section ?? 0, max: 15, desc: 'Clarity, readability, storytelling hook' },
    { label: 'Work experience', value: breakdown.experience ?? 0, max: 20, desc: 'Action verbs, metric-oriented outcomes' },
    { label: 'Skills validation', value: breakdown.skills ?? 0, max: 15, desc: 'SEO saturation & endorsement depth' },
    { label: 'Certifications', value: breakdown.certifications ?? 0, max: 10, desc: 'Credential updates & domain growth' },
    { label: 'Education alignment', value: breakdown.education ?? 0, max: 10, desc: 'Degree status & scholastic value' },
    { label: 'Network signals', value: breakdown.network_signals ?? 0, max: 10, desc: 'Interaction stats, testimonials, activity' },
    { label: 'Completeness indexes', value: breakdown.completeness ?? 0, max: 5, desc: 'Profile configuration completeness ratio' },
  ];

  const getPercentColor = (percent: number) => {
    if (percent >= 75) return 'bg-brand-cyan';
    if (percent >= 50) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-7 space-y-6">
      <div className="border-b border-white/10 pb-3 flex justify-between items-center">
        <h3 className="font-display font-medium text-base text-white flex items-center gap-2">
          Sub-Score Assessment
        </h3>
        <span className="text-[10px] text-white/40 uppercase font-mono font-bold tracking-widest">
          Weighted Indexes
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
        {items.map((item, index) => {
          const percent = Math.min(100, Math.floor((item.value / item.max) * 100));
          const colorClass = getPercentColor(percent);

          return (
            <div key={index} className="space-y-1.5 group">
              <div className="flex justify-between items-end">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-white tracking-tight group-hover:text-brand-cyan transition-colors duration-200">
                    {item.label}
                  </span>
                  <span className="text-[10px] text-white/40 font-light leading-relaxed">
                    {item.desc}
                  </span>
                </div>
                <span className="text-xs font-mono font-medium text-white/60">
                  {item.value} / {item.max}
                </span>
              </div>

              {/* Progress Bar Container */}
              <div className="h-2 w-full bg-black/40 border border-white/5 rounded-full overflow-hidden relative">
                <div
                  className={`h-full ${colorClass} rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${percent}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
