import { CareerPath } from '../types.js';
import { Briefcase, Milestone, Coins, Building, CheckSquare } from 'lucide-react';

interface CareerPathCardsProps {
  paths: CareerPath[];
}

export default function CareerPathCards({ paths }: CareerPathCardsProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 border-b border-white/10 pb-3">
        <h3 className="font-display font-medium text-lg text-white flex items-center gap-2">
          Recommended Career Vectors
        </h3>
        <span className="px-2 py-0.5 bg-brand-cyan/10 border border-brand-cyan/20 rounded text-[10px] text-brand-cyan font-mono">
          Growth Tracks
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {paths && paths.length > 0 ? (
          paths.map((path, index) => {
            return (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-brand-blue/40 hover:shadow-[0_15px_30px_rgba(0,0,0,0.3)] transition-all duration-300 relative group flex flex-col justify-between"
              >
                {/* Accent line on card header */}
                <div className="absolute top-0 inset-x-8 h-[2px] bg-gradient-to-r from-brand-blue/0 via-brand-cyan/30 to-brand-blue/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="space-y-5">
                  {/* Title and Career Category */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8.5 h-8.5 rounded-lg bg-brand-blue/10 border border-white/5 flex items-center justify-center text-brand-cyan shrink-0 shadow-[0_0_12px_rgba(37,99,235,0.1)]">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <h4 className="text-sm font-bold text-white tracking-tight group-hover:text-brand-cyan transition-all duration-350">
                        {path.title}
                      </h4>
                    </div>
                  </div>

                  {/* Match score bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-end">
                      <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-white/40">
                        Capability Match
                      </span>
                      <span className="text-xs font-mono font-bold text-brand-cyan">
                        {path.match_percent}%
                      </span>
                    </div>
                    {/* Horizontal state track */}
                    <div className="h-1.5 w-full bg-black/40 border border-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-brand-blue to-brand-cyan rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${path.match_percent}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Salary information */}
                  <div className="flex items-center justify-between p-3.5 bg-black/35 border border-white/5 rounded-2xl">
                    <div className="flex items-center gap-2">
                      <Coins className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="text-xs text-white/45 font-semibold">Average Annual Salary</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-400">
                      {path.avg_salary_inr || '₹14,00,000'}
                    </span>
                  </div>

                  {/* Description paragraph */}
                  <p className="text-xs text-white/60 leading-relaxed font-sans font-light">
                    {path.description}
                  </p>

                  {/* Required roadmap steps list */}
                  {path.required_steps && path.required_steps.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-white/40 block mb-1.5 flex items-center gap-1.5 font-sans">
                        <Milestone className="w-3.5 h-3.5" /> Next Strategic Steps
                      </span>
                      <ul className="space-y-2">
                        {path.required_steps.map((step, sIdx) => (
                          <li key={sIdx} className="flex gap-2 items-start text-xs text-white/70 font-light">
                            <CheckSquare className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                            <span className="leading-snug">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Recruiter listing tags */}
                {path.companies_hiring && path.companies_hiring.length > 0 && (
                  <div className="mt-5 pt-3.5 border-t border-white/10">
                    <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-white/40 block mb-2 flex items-center gap-1 font-sans">
                      <Building className="w-3.5 h-3.5" /> Active Recruiting Targets
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {path.companies_hiring.map((company, cIdx) => (
                        <span
                          key={cIdx}
                          className="bg-black/40 border border-white/10 text-[9px] px-2 py-0.5 rounded text-white/60 font-mono"
                        >
                          {company}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            );
          })
        ) : (
          <div className="col-span-3 text-center py-6 text-white/40 text-sm">
            Evaluating ideal performance vectors. Keep optimizing.
          </div>
        )}
      </div>
    </div>
  );
}
