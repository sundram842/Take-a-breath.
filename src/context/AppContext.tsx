import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { UserSettings, PracticeSession } from '../types';
import { getSettings, saveSettings, getSessions, saveSession } from '../utils/storage';

interface AppContextType {
  settings: UserSettings;
  updateSettings: (settings: UserSettings) => void;
  sessions: PracticeSession[];
  addSession: (session: PracticeSession) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<UserSettings>(getSettings);
  const [sessions, setSessions] = useState<PracticeSession[]>(getSessions);

  useEffect(() => {
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.theme]);

  const updateSettings = (newSettings: UserSettings) => {
    setSettings(newSettings);
    saveSettings(newSettings);
  };

  const addSession = (session: PracticeSession) => {
    setSessions((prev) => [...prev, session]);
    saveSession(session);
  };

  return (
    <AppContext.Provider value={{ settings, updateSettings, sessions, addSession }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
