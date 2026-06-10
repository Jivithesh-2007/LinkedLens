import { create } from 'zustand';
import { User, AnalysisHistoryItem } from '../types.js';

interface AppState {
  user: User | null;
  token: string | null;
  history: AnalysisHistoryItem[];
  activeAnalysis: AnalysisHistoryItem | null;
  loading: boolean;
  
  // Actions
  setSession: (user: User, token: string) => void;
  clearSession: () => void;
  setHistory: (history: AnalysisHistoryItem[]) => void;
  setActiveAnalysis: (analysis: AnalysisHistoryItem | null) => void;
  fetchHistory: () => Promise<void>;
  deleteHistoryItem: (id: string) => Promise<boolean>;
}

export const useStore = create<AppState>((set, get) => {
  // Load initial cookies/auth state from localStorage if present
  const initialToken = localStorage.getItem('linkedlens_token');
  const initialUserRaw = localStorage.getItem('linkedlens_user');
  let initialUser: User | null = null;
  try {
    if (initialUserRaw) {
      initialUser = JSON.parse(initialUserRaw);
    }
  } catch (error) {
    console.error('Error parsing stored user data:', error);
  }

  return {
    user: initialUser,
    token: initialToken,
    history: [],
    activeAnalysis: null,
    loading: false,

    setSession: (user, token) => {
      localStorage.setItem('linkedlens_token', token);
      localStorage.setItem('linkedlens_user', JSON.stringify(user));
      set({ user, token });
    },

    clearSession: () => {
      localStorage.removeItem('linkedlens_token');
      localStorage.removeItem('linkedlens_user');
      set({ user: null, token: null, history: [], activeAnalysis: null });
    },

    setHistory: (history) => set({ history }),
    setActiveAnalysis: (activeAnalysis) => set({ activeAnalysis }),

    fetchHistory: async () => {
      const { token } = get();
      if (!token) return;

      set({ loading: true });
      try {
        const res = await fetch('/api/history', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (res.ok) {
          const data = await res.json();
          set({ history: data.history || [] });
        } else {
          console.error('Failed to retrieve list history from API');
        }
      } catch (error) {
        console.error('Error loading history:', error);
      } finally {
        set({ loading: false });
      }
    },

    deleteHistoryItem: async (id) => {
      const { token, history, activeAnalysis } = get();
      if (!token) return false;

      try {
        const res = await fetch(`/api/history/${id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (res.ok) {
          // Remove from local array
          const nextHistory = history.filter(item => item.id !== id);
          const nextActive = activeAnalysis?.id === id ? null : activeAnalysis;
          set({ history: nextHistory, activeAnalysis: nextActive });
          return true;
        }
        return false;
      } catch (error) {
        console.error('Failed to delete history item:', error);
        return false;
      }
    }
  };
});
