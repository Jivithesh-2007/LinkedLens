import { useState } from 'react';
import { Rewrite } from '../types.js';
import { Clipboard, Check, RefreshCw, PenTool, Sparkles } from 'lucide-react';

interface RewriteSuggestionProps {
  headline: Rewrite;
  about: Rewrite;
}

export default function RewriteSuggestion({ headline, about }: RewriteSuggestionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-8">
      
      {/* Title */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-3">
        <h3 className="font-display font-medium text-lg text-white flex items-center gap-2">
          High-Converting AI Copywriting Reconstructs
        </h3>
        <span className="px-2 py-0.5 bg-brand-cyan/10 border border-brand-cyan/20 rounded text-[10px] text-brand-cyan font-mono2 font-mono">
          Copywriting
        </span>
      </div>

      <div className="grid grid-cols-1 gap-7">
        
        {/* Module 1: Headline Rewrite */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-brand-blue/30 transition-all duration-300">
          <div className="flex items-center gap-2.5 mb-5 border-b border-white/10 pb-3">
            <div className="w-8 h-8 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-cyan">
              <PenTool className="w-4 h-4" />
            </div>
            <span className="font-display font-medium text-sm text-white">
              SEO Professional Headline Optimization
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">
            {/* Original */}
            <div className="p-4 bg-black/35 border border-white/5 rounded-2xl space-y-1.5 flex flex-col justify-between">
              <div>
                <span className="text-[9px] uppercase font-mono text-white/40 font-bold block mb-1">Detected Baseline</span>
                <p className="text-xs text-white/60 italic font-light leading-relaxed">
                  "{headline?.original || 'No prior headline provided on scan'}"
                </p>
              </div>
            </div>

            {/* AI Suggested */}
            <div className="p-4 bg-brand-cyan/5 border border-brand-cyan/20 rounded-2xl space-y-2 flex flex-col justify-between relative group">
              <div className="absolute top-3 right-3">
                <button
                  onClick={() => handleCopy(headline?.suggested, 'headline')}
                  className="p-1.5 bg-black/45 border border-white/15 hover:border-brand-blue rounded text-white/70 hover:text-brand-cyan transition-all cursor-pointer"
                  title="Copy Optimized Headline"
                >
                  {copiedId === 'headline' ? <Check className="w-4 h-4 text-emerald-400" /> : <Clipboard className="w-4 h-4" />}
                </button>
              </div>

              <div>
                <span className="text-[9px] uppercase font-mono text-brand-cyan font-bold block mb-1 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-brand-cyan animate-pulse" /> LinkedLens SEO Output
                </span>
                <p className="text-sm text-white font-medium pr-8 font-sans leading-relaxed">
                  {headline?.suggested || 'No recommendation output - try analyzing profile pdf export.'}
                </p>
              </div>

              {headline?.reason && (
                <div className="mt-3 pt-2 border-t border-white/5 text-[10px] text-white/40 italic font-light leading-relaxed">
                  <span className="font-bold text-white/50 not-italic">Strategy:</span> {headline.reason}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Module 2: About Section Rewrite */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-brand-blue/30 transition-all duration-300">
          <div className="flex items-center gap-2.5 mb-5 border-b border-white/10 pb-3">
            <div className="w-8 h-8 rounded-lg bg-brand-cyan/10 flex items-center justify-center text-brand-cyan">
              <RefreshCw className="w-4 h-4" />
            </div>
            <span className="font-display font-medium text-sm text-white">
              "About" Section Biography Storytelling
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Original */}
            <div className="p-4 bg-black/35 border border-white/5 rounded-2xl flex flex-col justify-between">
              <div>
                <span className="text-[9px] uppercase font-mono text-white/40 font-bold block mb-1">Baseline Data</span>
                <p className="text-xs text-white/50 whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto font-light">
                  {about?.original || 'No detailed descriptive content found on scan.'}
                </p>
              </div>
            </div>

            {/* AI Suggested */}
            <div className="p-4 bg-brand-cyan/5 border border-brand-cyan/20 rounded-2xl flex flex-col justify-between relative group">
              <div className="absolute top-3 right-3">
                <button
                  onClick={() => handleCopy(about?.suggested, 'about')}
                  className="p-1.5 bg-black/45 border border-white/15 hover:border-brand-blue rounded text-white/70 hover:text-brand-cyan transition-all cursor-pointer"
                  title="Copy Optimized Bio"
                >
                  {copiedId === 'about' ? <Check className="w-4 h-4 text-emerald-400" /> : <Clipboard className="w-4 h-4" />}
                </button>
              </div>

              <div>
                <span className="text-[9px] uppercase font-mono text-brand-cyan font-bold block mb-1.5 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-brand-cyan animate-pulse" /> LinkedLens Storytelling Bio
                </span>
                <p className="text-xs text-white/70 whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto pr-8 font-light">
                  {about?.suggested || 'No bio suggestion output.'}
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
