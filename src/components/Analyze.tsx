import { useState } from 'react';
import { useStore } from '../store/useStore.js';
import InputTabs from './InputTabs.js';
import LoadingSteps from './LoadingSteps.js';
import { AlertTriangle, Cpu, Users, Award, ShieldCheck } from 'lucide-react';

interface AnalyzeProps {
  onNavigate: (view: 'landing' | 'login' | 'register' | 'analyze' | 'dashboard' | 'history') => void;
}

export default function Analyze({ onNavigate }: AnalyzeProps) {
  const { token, setActiveAnalysis, fetchHistory } = useStore();
  const [loading, setLoading] = useState(false);
  const [errorHeader, setErrorHeader] = useState('');

  const handleAnalyzeUrl = async (url: string) => {
    if (!token) {
      setErrorHeader('You must be registered or logged in to perform profile scans.');
      onNavigate('login');
      return;
    }

    setLoading(true);
    setErrorHeader('');

    try {
      const res = await fetch('/api/analyze/url', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ url })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Server rejected LinkedIn public link parsing request.');
      }

      // Update Zustand
      setActiveAnalysis(data.analysis);
      await fetchHistory(); // reload history lists
      onNavigate('dashboard');
    } catch (err: any) {
      console.error(err);
      setErrorHeader(err.message || 'A network error halted the analysis.');
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyzePdf = async (base64Data: string, filename: string) => {
    if (!token) {
      setErrorHeader('You must be logged in to inspect profile exports.');
      onNavigate('login');
      return;
    }

    setLoading(true);
    setErrorHeader('');

    try {
      const res = await fetch('/api/analyze/pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ pdfData: base64Data, filename })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed parsing PDF document.');
      }

      setActiveAnalysis(data.analysis);
      await fetchHistory(); // refresh local records
      onNavigate('dashboard');
    } catch (err: any) {
      console.error(err);
      setErrorHeader(err.message || 'Failed processing your PDF file.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">
      {/* Upper overview header */}
      {!loading && (
        <div className="text-center space-y-3">
          <h2 className="font-display font-medium text-3xl sm:text-4xl text-white tracking-tight">
            Trigger Profile Evaluation
          </h2>
          <p className="text-xs text-white/40 max-w-xl mx-auto leading-relaxed">
            Choose your preferred approach: paste a public URLs or upload your direct LinkedIn text-PDF copy. No browser tracking or credentials required.
          </p>
        </div>
      )}

      {/* Dynamic Loaders Overlay */}
      {loading ? (
        <div className="py-6 animate-pulse">
          <LoadingSteps />
        </div>
      ) : (
        <div className="space-y-6">
          {errorHeader && (
            <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-450 text-xs flex items-start gap-2 max-w-2xl mx-auto animate-fade-in font-sans">
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-rose-400" />
              <span>{errorHeader}</span>
            </div>
          )}

          {/* Interactive input selectors */}
          <div className="max-w-2xl mx-auto">
            <InputTabs 
              onAnalyzeUrl={handleAnalyzeUrl}
              onAnalyzePdf={handleAnalyzePdf}
              loading={loading}
            />
          </div>
        </div>
      )}

      {/* Bottom feature trust indicators footer */}
      {!loading && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto pt-8 border-t border-white/10 text-center font-sans">
          <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-2">
            <div className="mx-auto w-8 h-8 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-cyan">
              <Cpu className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-white">Neural NLP Audit</h4>
            <span className="text-[10px] text-white/40 leading-relaxed block">
              Gemini evaluates contextual impact, grammar density, and industry keyword matching.
            </span>
          </div>

          <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-2">
            <div className="mx-auto w-8 h-8 rounded-full bg-brand-cyan/10 flex items-center justify-center text-brand-cyan">
              <Users className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-white">Competitive Placement</h4>
            <span className="text-[10px] text-white/40 leading-relaxed block">
              Profiles are measured against high-ranking competitors in analogous locations and fields.
            </span>
          </div>

          <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-2">
            <div className="mx-auto w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <Award className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-white">Actionable Checkpoints</h4>
            <span className="text-[10px] text-white/40 leading-relaxed block">
              Obtain exact step-by-step rewrites and fast win checkboxes you can apply directly today.
            </span>
          </div>
        </div>
      )}

    </div>
  );
}
