import { AnalysisHistoryItem } from '../types.js';
import { Calendar, Trash2, ArrowRight, FileUp, Link2, Eye } from 'lucide-react';

interface HistoryCardProps {
  key?: string | number;
  item: AnalysisHistoryItem;
  onSelect: (item: AnalysisHistoryItem) => void;
  onDelete: (id: string) => void;
}

export default function HistoryCard({ item, onSelect, onDelete }: HistoryCardProps) {
  const dateFormatted = new Date(item.scanDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const getBadgeColors = (score: number) => {
    if (score >= 75) return 'text-brand-cyan border-brand-cyan/20 bg-brand-cyan/10';
    if (score >= 50) return 'text-amber-400 border-amber-500/20 bg-amber-500/10';
    return 'text-rose-400 border-rose-500/20 bg-rose-500/10';
  };

  const badgeClass = getBadgeColors(item.result?.overall_score ?? 0);

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-brand-blue/40 hover:shadow-[0_8px_20px_rgba(0,0,0,0.4)] transition-all duration-200 flex flex-col justify-between relative group">
      <div className="space-y-4">
        
        {/* Top Header line */}
        <div className="flex justify-between items-start gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-black/45 border border-white/10 flex items-center justify-center">
              {item.inputType === 'pdf' ? <FileUp className="w-4 h-4 text-brand-cyan" /> : <Link2 className="w-4 h-4 text-brand-blue" />}
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] uppercase font-mono tracking-widest text-white/40 font-bold">Input Method</span>
              <span className="text-xs font-semibold text-white truncate max-w-[150px]" title={item.inputValue}>
                {item.inputType === 'pdf' ? item.inputValue : item.inputValue.replace('https://www.linkedin.com/in/', '')}
              </span>
            </div>
          </div>

          <div className={`px-2.5 py-0.5 border rounded-full text-xs font-mono font-bold ${badgeClass}`}>
            {item.result?.profile_grade ?? 'B'}
          </div>
        </div>

        {/* Date line */}
        <div className="flex items-center gap-1.5 text-[10px] text-white/40 font-mono">
          <Calendar className="w-3.5 h-3.5" />
          <span>{dateFormatted}</span>
        </div>

        {/* Short Summary text extract */}
        <p className="text-xs text-white/60 font-sans leading-relaxed line-clamp-2 font-light">
          {item.result?.summary || 'LinkedIn Optimization Audit Report.'}
        </p>

        {/* Visual score gauge */}
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] font-mono text-white/40">
            <span>Audit Score</span>
            <span className="font-bold text-white">{item.result?.overall_score}%</span>
          </div>
          <div className="h-1 w-full bg-black/40 border border-white/5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-brand-blue to-brand-cyan rounded-full"
              style={{ width: `${item.result?.overall_score ?? 0}%` }}
            ></div>
          </div>
        </div>

      </div>

      {/* Trigger Buttons */}
      <div className="flex items-center gap-2 mt-5 pt-3.5 border-t border-white/10">
        <button
          onClick={() => onSelect(item)}
          className="flex-1 py-1.5 bg-transparent border border-white/10 hover:border-brand-blue/60 hover:bg-white/5 hover:text-brand-cyan rounded-xl text-xs font-medium text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          Review Report
        </button>
        <button
          onClick={() => onDelete(item.id)}
          className="p-2 bg-transparent border border-white/10 hover:border-rose-500/50 hover:bg-rose-500/5 text-white/40 hover:text-rose-400 rounded-xl transition-all cursor-pointer"
          title="Delete Audit"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
