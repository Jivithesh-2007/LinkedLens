import React, { useState, useRef } from 'react';
import { Link2, FileUp, AlertCircle, Sparkles, Upload } from 'lucide-react';

interface InputTabsProps {
  onAnalyzeUrl: (url: string) => void;
  onAnalyzePdf: (base64Data: string, filename: string) => void;
  loading: boolean;
}

export default function InputTabs({ onAnalyzeUrl, onAnalyzePdf, loading }: InputTabsProps) {
  const [activeTab, setActiveTab] = useState<'url' | 'pdf'>('url');
  const [profileUrl, setProfileUrl] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [pdfError, setPdfError] = useState('');
  const [selectedFileName, setSelectedFileName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileUrl.trim()) return;
    if (!profileUrl.includes('linkedin.com/')) {
       alert('Please enter a valid LinkedIn profile URL (e.g., https://www.linkedin.com/in/username)');
       return;
    }
    onAnalyzeUrl(profileUrl.trim());
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processPdfFile(file);
    }
  };

  const processPdfFile = (file: File) => {
    if (file.type !== 'application/pdf') {
      setPdfError('Only official PDF documents are accepted. Please try again.');
      return;
    }
    setPdfError('');
    setSelectedFileName(file.name);

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      // Extract pure base64 data by removing data:application/pdf;base64, prefix
      const base64Data = result.split(',')[1];
      if (base64Data) {
        onAnalyzePdf(base64Data, file.name);
      } else {
        setPdfError('Error decoding the file content. Please try re-exporting.');
      }
    };
    reader.onerror = () => {
      setPdfError('File could not be read properly.');
    };
    reader.readAsDataURL(file);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const onDragLeave = () => {
    setDragOver(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processPdfFile(file);
    }
  };

  return (
    <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-[0_10px_35px_rgba(0,0,0,0.5)]">
      
      {/* Tab Selectors */}
      <div className="flex border border-white/5 mb-8 p-1 bg-black/35 rounded-xl">
        <button
          onClick={() => !loading && setActiveTab('url')}
          disabled={loading}
          className={`flex-1 flex items-center justify-center gap-2.5 py-3 rounded-lg text-xs tracking-wider uppercase font-medium transition-all duration-300 cursor-pointer ${
            activeTab === 'url'
              ? 'bg-brand-blue text-white shadow-lg shadow-blue-600/20'
              : 'text-white/40 hover:text-white'
          }`}
        >
          <Link2 className="w-4 h-4" />
          LinkedIn URL
        </button>
        <button
          onClick={() => !loading && setActiveTab('pdf')}
          disabled={loading}
          className={`flex-1 flex items-center justify-center gap-2.5 py-3 rounded-lg text-xs tracking-wider uppercase font-medium transition-all duration-300 cursor-pointer ${
            activeTab === 'pdf'
              ? 'bg-brand-blue text-white shadow-lg shadow-blue-600/20'
              : 'text-white/40 hover:text-white'
          }`}
        >
          <FileUp className="w-4 h-4" />
          LinkedIn PDF Export
        </button>
      </div>

      {/* Tab 1: LinkedIn URL */}
      {activeTab === 'url' && (
        <form onSubmit={handleUrlSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium tracking-wide text-white uppercase font-display">
              Public Profile URL
            </label>
            <p className="text-xs text-white/40 leading-relaxed">
              Analyze your web presence search index. Paste your public link handle directly.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                <Link2 className="w-4 h-4" />
              </div>
              <input
                type="url"
                required
                disabled={loading}
                value={profileUrl}
                onChange={(e) => setProfileUrl(e.target.value)}
                placeholder="https://www.linkedin.com/in/john-doe-1234b/"
                className="w-full pl-11 pr-4 py-3.5 bg-black/40 border border-white/10 focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/20 rounded-xl text-sm placeholder-white/20 outline-none text-white transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !profileUrl}
              className="px-6 py-3.5 rounded-xl font-display font-medium text-xs tracking-wider uppercase text-slate-900 bg-gradient-to-r from-brand-blue to-brand-cyan hover:from-blue-600 hover:to-cyan-400 disabled:from-white/5 disabled:to-white/5 disabled:text-white/20 shadow-[0_5px_15px_rgba(37,99,235,0.2)] hover:shadow-[0_5px_20px_rgba(6,182,212,0.35)] flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 animate-pulse" />
              Analyze Screen
            </button>
          </div>

          {/* Disclaimer section */}
          <div className="flex gap-3 p-4 bg-white/5 border border-white/10 rounded-xl text-xs text-white/60 leading-relaxed">
            <AlertCircle className="w-5 h-5 text-brand-cyan shrink-0" />
            <div>
              <span className="font-bold text-white block mb-0.5">Scraping Disclaimer & Safety Alert</span>
              Works with public profiles only. To protect private credentials, LinkedLens does not request member cookies. If the target handle is private, we automatically construct a highly representative mockup tailored to your username profile, ensuring a pristine audit!
            </div>
          </div>
        </form>
      )}

      {/* Tab 2: LinkedIn PDF Upload */}
      {activeTab === 'pdf' && (
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium tracking-wide text-white uppercase font-display">
              Upload PDF Archive
            </label>
            <p className="text-xs text-white/40 leading-relaxed">
              Highly recommended! Export an official text copy of your dashboard from LinkedIn and drop here.
            </p>
          </div>

          <div
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            onClick={() => !loading && fileInputRef.current?.click()}
            className={`cursor-pointer border-2 border-dashed rounded-2xl p-10 text-center flex flex-col items-center justify-center gap-4 transition-all ${
              dragOver
                ? 'border-brand-cyan bg-brand-cyan/10'
                : 'border-white/10 bg-black/40 hover:border-brand-cyan/50'
            } ${loading ? 'opacity-50 pointer-events-none' : ''}`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="application/pdf"
              className="hidden"
            />
            
            <div className="w-14 h-14 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-cyan group-hover:scale-110 transition-transform">
              <Upload className="w-6 h-6" />
            </div>

            <div className="space-y-1.5">
              <p className="text-sm font-bold text-white">
                {selectedFileName ? `Selected: ${selectedFileName}` : 'Drag & drop your LinkedIn profile.pdf here'}
              </p>
              <p className="text-xs text-white/40">
                or click to browse local files (Max 10MB)
              </p>
            </div>
          </div>

          {pdfError && (
            <div className="flex items-center gap-2 text-rose-400 text-xs p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg">
              <AlertCircle className="w-4.5 h-4.5 shrink-0" />
              <span>{pdfError}</span>
            </div>
          )}

          {/* Quick instructions panel */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2 text-xs text-white/50 leading-relaxed">
            <span className="font-semibold text-white block mb-1">💡 How to download your LinkedIn PDF copy:</span>
            <ol className="list-decimal pl-4.5 space-y-1.5">
              <li>Open LinkedIn &rarr; Go to <span className="text-white">Settings & Privacy</span></li>
              <li>Select <span className="text-white">Data Privacy</span> &rarr; Choose <span className="text-white">Get a copy of your data</span></li>
              <li>Check <span className="text-white font-medium">"Download PDF copy"</span> or complete archives and download.</li>
              <li>Once received, drop the file directly in the visual field above!</li>
            </ol>
          </div>
        </div>
      )}

    </div>
  );
}
