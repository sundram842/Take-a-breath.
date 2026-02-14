export interface BreathPhase {
  name: 'inhale' | 'hold' | 'exhale' | 'holdAfterExhale';
  label: string;
  duration: number; // seconds
  instruction: string; // guidance text for the user
}

export interface BreathingTechnique {
  id: string;
  name: string;
  tagline: string;
  description: string;
  scienceBrief: string; // short "why this works"
  benefits: string[];
  safetyNotes: string[];
  contraindications: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  breathsPerMinute: number;
  phases: BreathPhase[];
  steps: string[]; // step-by-step guidance
  icon: string;
  color: string;
}

export type MoodLevel = 1 | 2 | 3 | 4 | 5;

export interface PracticeSession {
  id: string;
  techniqueId: string;
  techniqueName: string;
  date: string; // ISO date
  duration: number; // total seconds practiced
  cycles: number;
  moodBefore: MoodLevel | null;
  moodAfter: MoodLevel | null;
  completedAt: string; // ISO datetime
}

export interface UserSettings {
  techniques: Record<string, BreathPhase[]>;
  defaultDuration: number; // minutes
  soundEnabled: boolean;
  theme: 'light' | 'dark';
  beginnerMode: boolean;
  onboardingComplete: boolean;
}

export interface ScienceTopic {
  id: string;
  title: string;
  icon: string;
  summary: string;
  content: string[];
  source: string;
}
