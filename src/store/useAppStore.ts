import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ThemeMode, BaremoMerits } from '../types/domain';

interface AppPreferencesState {
  themeMode: ThemeMode;
  fontSizeScale: 'normal' | 'grande' | 'muy_grande';
  focusMode: boolean;
  cutoffScore100: number;
  defaultPenaltyRatio: number;
  targetExamDate: string;
  dailyMinutesGoal: number;
  studyStreakDays: number;
  lastStudyDay: string | null;
  baremoMerits: BaremoMerits;
  geminiApiKeyLocal: string;
  // Local-only GitHub Secret Gist sync config (never committed to GitHub repo)
  githubGistTokenLocal: string;
  githubGistIdLocal: string;
  autoSyncGistOnExam: boolean;
  lastGistSyncAt: string | null;
  setThemeMode: (mode: ThemeMode) => void;
  setFontSizeScale: (scale: 'normal' | 'grande' | 'muy_grande') => void;
  toggleFocusMode: () => void;
  setCutoffScore100: (score: number) => void;
  setDefaultPenaltyRatio: (ratio: number) => void;
  setTargetExamDate: (date: string) => void;
  setBaremoMerits: (merits: BaremoMerits) => void;
  setGeminiApiKeyLocal: (key: string) => void;
  setGithubGistConfig: (cfg: {
    token?: string;
    gistId?: string;
    autoSync?: boolean;
    lastSyncAt?: string | null;
  }) => void;
  clearGithubGistConfig: () => void;
  registerStudyActivityToday: () => void;
  resetStudyStreak: () => void;
}

export const useAppStore = create<AppPreferencesState>()(
  persist(
    (set, get) => ({
      themeMode: 'sanitario',
      fontSizeScale: 'normal',
      focusMode: false,
      cutoffScore100: 50,
      defaultPenaltyRatio: 0.25,
      targetExamDate: '2027-05-15',
      dailyMinutesGoal: 90,
      studyStreakDays: 1,
      lastStudyDay: new Date().toISOString().slice(0, 10),
      baremoMerits: {
        monthsSAS: 12,
        monthsOtherPublic: 0,
        officialTitles: 1,
        cfcCredits: 40,
        examsPassedPrevOEP: 1,
      },
      geminiApiKeyLocal: '',
      githubGistTokenLocal: '',
      githubGistIdLocal: '',
      autoSyncGistOnExam: true,
      lastGistSyncAt: null,
      setThemeMode: (themeMode) => set({ themeMode }),
      setFontSizeScale: (fontSizeScale) => set({ fontSizeScale }),
      toggleFocusMode: () => set((s) => ({ focusMode: !s.focusMode })),
      setCutoffScore100: (cutoffScore100) => set({ cutoffScore100 }),
      setDefaultPenaltyRatio: (defaultPenaltyRatio) => set({ defaultPenaltyRatio }),
      setTargetExamDate: (targetExamDate) => set({ targetExamDate }),
      setBaremoMerits: (baremoMerits) => set({ baremoMerits }),
      setGeminiApiKeyLocal: (geminiApiKeyLocal) => set({ geminiApiKeyLocal }),
      setGithubGistConfig: (cfg) =>
        set((s) => ({
          githubGistTokenLocal: cfg.token !== undefined ? cfg.token : s.githubGistTokenLocal,
          githubGistIdLocal: cfg.gistId !== undefined ? cfg.gistId : s.githubGistIdLocal,
          autoSyncGistOnExam: cfg.autoSync !== undefined ? cfg.autoSync : s.autoSyncGistOnExam,
          lastGistSyncAt: cfg.lastSyncAt !== undefined ? cfg.lastSyncAt : s.lastGistSyncAt,
        })),
      clearGithubGistConfig: () =>
        set({
          githubGistTokenLocal: '',
          githubGistIdLocal: '',
          lastGistSyncAt: null,
        }),
      resetStudyStreak: () => set({ studyStreakDays: 0, lastStudyDay: null }),
      registerStudyActivityToday: () => {
        const today = new Date().toISOString().slice(0, 10);
        const last = get().lastStudyDay;
        if (last === today) return;
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yStr = yesterday.toISOString().slice(0, 10);
        if (last === yStr) {
          set({ studyStreakDays: get().studyStreakDays + 1, lastStudyDay: today });
        } else {
          set({ studyStreakDays: 1, lastStudyDay: today });
        }
      },
    }),
    {
      name: 'oposas-tcae-preferences-v1',
    }
  )
);
