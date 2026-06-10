import { useEffect, useState } from 'react';
import { Loader2, CheckCircle2, ChevronRight, Cpu } from 'lucide-react';

export default function LoadingSteps() {
  const steps = [
    { label: 'Reading profile content...', desc: 'Extracting metadata, education clusters and work experience blocks' },
    { label: 'Calculating optimization scores...', desc: 'Weighing section grades against modern recruitment benchmarks' },
    { label: 'Identifying professional skill gaps...', desc: 'Analyzing missing high income skills and target tools' },
    { label: 'Mapping career path trajectories...', desc: 'Correlating candidate experience with current INR market listings' },
    { label: 'Estimating annual salary ranges...', desc: 'Synthesizing upskill indexes and localized sector compensation data' },
    { label: 'Generating comprehensive optimization report...', desc: 'Formulating premium re-writes and instant win checkpoints' }
  ];

  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // Automatically advance steps as a helpful progress feedback
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        return prev; // Hold on final step
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 max-w-2xl mx-auto shadow-2xl">
      
      {/* Top Animation Tracker */}
      <div className="flex items-center gap-3 border-b border-white/10 pb-4">
        <div className="w-10 h-10 rounded-xl bg-brand-cyan/10 flex items-center justify-center text-brand-cyan">
          <Cpu className="w-5 h-5 animate-spin" />
        </div>
        <div>
          <h3 className="font-display font-medium text-white">LinkedLens Scrutineer</h3>
          <p className="text-[10px] text-white/40 font-mono tracking-widest uppercase">Deep AI Analysis is active</p>
        </div>
      </div>

      <div className="space-y-4 font-sans">
        {steps.map((step, idx) => {
          const isActive = idx === currentStep;
          const isCompleted = idx < currentStep;

          return (
            <div 
              key={idx} 
              className={`flex items-start gap-3.5 p-4 rounded-xl border transition-all duration-300 ${
                isActive 
                  ? 'bg-brand-blue/10 border-brand-blue/30 text-white scale-[1.02] shadow-[0_4px_16px_rgba(59,130,246,0.1)]' 
                  : isCompleted 
                  ? 'bg-black/30 border-white/5 text-white/40' 
                  : 'bg-black/10 border-transparent text-white/20 opacity-40'
              }`}
            >
              <div className="shrink-0 mt-0.5">
                {isCompleted ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                ) : isActive ? (
                  <Loader2 className="w-5 h-5 text-brand-cyan animate-spin" />
                ) : (
                  <ChevronRight className="w-5 h-5" />
                )}
              </div>
              <div className="space-y-0.5">
                <span className={`text-xs font-bold ${isActive ? 'text-brand-cyan' : isCompleted ? 'text-white/60 line-through' : 'text-white/20'}`}>
                  {step.label}
                </span>
                <p className="text-[11px] text-white/40 font-normal leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-[10px] text-white/30 text-center leading-relaxed font-mono mt-2">
        Scanning files takes ~15-20 seconds for professional profile compilation. Do not exit page.
      </p>

    </div>
  );
}
