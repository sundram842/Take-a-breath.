import type { MoodLevel } from '../types';

interface Props {
  label: string;
  value: MoodLevel | null;
  onChange: (mood: MoodLevel) => void;
}

const moods: { level: MoodLevel; emoji: string; label: string }[] = [
  { level: 1, emoji: '😔', label: 'Very stressed' },
  { level: 2, emoji: '😟', label: 'Somewhat stressed' },
  { level: 3, emoji: '😐', label: 'Neutral' },
  { level: 4, emoji: '🙂', label: 'Calm' },
  { level: 5, emoji: '😌', label: 'Very calm' },
];

export default function MoodSelector({ label, value, onChange }: Props) {
  return (
    <div className="mood-selector" role="radiogroup" aria-label={label}>
      <span className="mood-label">{label}</span>
      <div className="mood-options">
        {moods.map((m) => (
          <button
            key={m.level}
            className={`mood-btn ${value === m.level ? 'selected' : ''}`}
            onClick={() => onChange(m.level)}
            aria-label={m.label}
            aria-checked={value === m.level}
            role="radio"
            title={m.label}
          >
            <span className="mood-emoji">{m.emoji}</span>
          </button>
        ))}
      </div>
      {value && (
        <span className="mood-feedback">
          {moods.find((m) => m.level === value)?.label}
        </span>
      )}
    </div>
  );
}
