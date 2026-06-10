import { useEffect, useState } from 'react';
import { useStore } from '../store/useStore.js';
import HistoryCard from './HistoryCard';
import { AnalysisHistoryItem } from '../types.js';
import { Calendar, UserCheck, AlertTriangle, RefreshCw, FileText } from 'lucide-react';

interface HistoryProps {
  onNavigate: (view: 'landing' | 'login' | 'register' | 'analyze' | 'dashboard' | 'history') => void;
}

export default function History({ onNavigate }: HistoryProps) {
  const { history, fetchHistory, deleteHistoryItem, setActiveAnalysis, token } = useStore();
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    if (token) {
      loadHistoryRecords();
    }
  }, [token]);

  const loadHistoryRecords = async () => {
    setLoading(true);
    setErrorText('');
    try {
      await fetchHistory();
    } catch (err: any) {
      setErrorText(err.message || 'Could not fetch historical logs.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (item: AnalysisHistoryItem) => {
    setActiveAnalysis(item);
    onNavigate('dashboard');
  };

  const handleDelete = (id: string) => {
    if (!window.confirm('Delete this saved profile scan?')) return;
    deleteHistoryItem(id).catch((err: any) => {
      alert(err.message || 'Deletion error.');
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-8 animate-fade-in font-sans">
      
      {/* Upper header segment with action logs summary */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-white/10 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h2 className="font-display font-medium text-2xl text-white">Audit Archive</h2>
            <span className="px-2.5 py-0.5 bg-black/40 border border-white/10 text-[10px] text-white/40 font-mono rounded">
              {history?.length || 0} Saved Reports
            </span>
          </div>
          <p className="text-xs text-white/40 font-light">Access and compare previous profile scans over time.</p>
        </div>

        <button
          onClick={loadHistoryRecords}
          disabled={loading}
          className="px-4 py-2 border border-white/10 hover:bg-white/5 bg-transparent rounded-xl text-xs font-medium text-white flex items-center gap-1.5 transition-all cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Reload List
        </button>
      </div>

      {errorText && (
        <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl text-center">
          {errorText}
        </div>
      )}

      {/* Grid listing */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
          {[1, 2, 3].map((placeholder) => (
            <div key={placeholder} className="h-56 bg-white/5 border border-white/10 rounded-2xl"></div>
          ))}
        </div>
      ) : history && history.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {history.map((record) => (
            <HistoryCard 
              key={record.id} 
              item={record} 
              onSelect={handleSelect} 
              onDelete={handleDelete} 
            />
          ))}
        </div>
      ) : (
        /* Empty state card block */
        <div className="p-12 text-center bg-white/5 border border-white/10 rounded-3xl max-w-lg mx-auto space-y-4">
          <div className="w-14 h-14 bg-black/30 border border-white/5 rounded-full flex items-center justify-center text-white/40 mx-auto">
            <FileText className="w-6 h-6 text-white/40" />
          </div>
          <div className="space-y-1.5">
            <h4 className="font-display font-medium text-sm text-white">No audits saved yet</h4>
            <p className="text-xs text-white/40 leading-relaxed max-w-xs mx-auto">
              Run your first report analysis by nesting a public URL or dropping a text-PDF archive in the evaluation hub.
            </p>
          </div>
          <button
            onClick={() => onNavigate('analyze')}
            className="px-5 py-2.5 bg-brand-blue hover:bg-blue-600 font-display font-medium text-xs text-white rounded-xl transition-all shadow-md cursor-pointer"
          >
            Start First Analysis
          </button>
        </div>
      )}

    </div>
  );
}
