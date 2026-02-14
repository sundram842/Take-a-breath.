import type { PracticeSession, UserSettings, BreathPhase } from '../types';
import { breathingTechniques } from '../data/techniques';

const SESSIONS_KEY = 'breathflow_sessions';
const SETTINGS_KEY = 'breathflow_settings';

function getDefaultSettings(): UserSettings {
  const techniques: Record<string, BreathPhase[]> = {};
  breathingTechniques.forEach((t) => {
    techniques[t.id] = t.phases.map((p) => ({ ...p }));
  });
  return {
    techniques,
    defaultDuration: 5,
    soundEnabled: true,
    theme: 'dark',
    beginnerMode: true,
    onboardingComplete: false,
  };
}

export function getSessions(): PracticeSession[] {
  const raw = localStorage.getItem(SESSIONS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveSession(session: PracticeSession): void {
  const sessions = getSessions();
  sessions.push(session);
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
}

export function clearSessions(): void {
  localStorage.removeItem(SESSIONS_KEY);
}

export function getSettings(): UserSettings {
  const raw = localStorage.getItem(SETTINGS_KEY);
  if (!raw) return getDefaultSettings();
  const saved = JSON.parse(raw) as UserSettings;
  const defaults = getDefaultSettings();
  for (const id of Object.keys(defaults.techniques)) {
    if (!saved.techniques[id]) {
      saved.techniques[id] = defaults.techniques[id];
    }
  }
  if (saved.beginnerMode === undefined) saved.beginnerMode = true;
  if (saved.onboardingComplete === undefined) saved.onboardingComplete = false;
  return saved;
}

export function saveSettings(settings: UserSettings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function resetSettings(): UserSettings {
  const defaults = getDefaultSettings();
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(defaults));
  return defaults;
}
