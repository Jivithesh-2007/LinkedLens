import { useEffect, useState } from 'react';

interface ScoreRingProps {
  score: number;
  grade: string;
}

export default function ScoreRing({ score, grade }: ScoreRingProps) {
  const [currentScore, setCurrentScore] = useState(0);

  useEffect(() => {
    // Reset and count up smoothly on evaluation load
    setCurrentScore(0);
    const duration = 1200; // ms
    const increment = score / (duration / 16); // ~60fps
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setCurrentScore(score);
        clearInterval(timer);
      } else {
        setCurrentScore(Math.floor(current));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [score]);

  // Color assignments: green >75, amber 50-75, red <50
  const getColorClass = (val: number) => {
    if (val >= 75) return { stroke: '#22d3ee', text: 'text-brand-cyan', bg: 'bg-brand-cyan/10', border: 'border-brand-cyan/25' };
    if (val >= 50) return { stroke: '#f59e0b', text: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/25' };
    return { stroke: '#ef4444', text: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/25' };
  };

  const colors = getColorClass(score);
  const strokeWidth = 10;
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (currentScore / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/10 rounded-3xl relative overflow-hidden group h-full">
      {/* Background glow shadow */}
      <div className={`absolute -inset-10 ${colors.bg} rounded-full filter blur-3xl opacity-30 transition-all group-hover:scale-125 duration-700`}></div>
      
      <div className="relative w-44 h-44 flex items-center justify-center">
        {/* Progress Circle SVG */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="88"
            cy="88"
            r={radius}
            className="stroke-white/5"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          <circle
            cx="88"
            cy="88"
            r={radius}
            stroke={colors.stroke}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-300 ease-out"
          />
        </svg>

        {/* Center Display Labels */}
        <div className="absolute flex flex-col items-center text-center">
          <span className="text-4xl sm:text-5xl font-light font-display text-white tracking-tighter">
            {currentScore}
          </span>
          <span className="text-[10px] uppercase font-mono tracking-widest text-white/40 font-bold">
            Audit Index
          </span>
        </div>
      </div>

      <div className="mt-5 text-center z-10-wrapper z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-black/40 border border-white/10 rounded-full text-xs font-mono">
          <span className="text-white/40 text-[10px] uppercase tracking-wider font-medium">Standing:</span>
          <span className={`${colors.text} font-bold text-sm uppercase`}>{grade}</span>
        </div>
      </div>
    </div>
  );
}
