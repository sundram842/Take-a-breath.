import { useState, useEffect } from 'react';
import type { TimerStatus } from '../hooks/useSandTimer';

interface TimeInputProps {
  hours: number;
  minutes: number;
  seconds: number;
  status: TimerStatus;
  formattedTotal: string;
  onTimeChange: (h: number, m: number, s: number) => void;
}

const PRESETS = [
  { label: '1 min', h: 0, m: 1, s: 0 },
  { label: '5 min', h: 0, m: 5, s: 0 },
  { label: '10 min', h: 0, m: 10, s: 0 },
  { label: '15 min', h: 0, m: 15, s: 0 },
  { label: '30 min', h: 0, m: 30, s: 0 },
];

export default function TimeInput({ hours, minutes, seconds, status, formattedTotal, onTimeChange }: TimeInputProps) {
  const [h, setH] = useState(String(hours));
  const [m, setM] = useState(String(minutes));
  const [s, setS] = useState(String(seconds));

  // Sync local state when external values reset
  useEffect(() => {
    if (status === 'idle') {
      setH(String(hours));
      setM(String(minutes));
      setS(String(seconds));
    }
  }, [hours, minutes, seconds, status]);

  const disabled = status !== 'idle';

  const clamp = (val: string, max: number) => {
    const n = parseInt(val, 10);
    if (isNaN(n) || n < 0) return 0;
    return Math.min(n, max);
  };

  const commit = (newH: string, newM: string, newS: string) => {
    onTimeChange(clamp(newH, 23), clamp(newM, 59), clamp(newS, 59));
  };

  const handleBlur = () => {
    const ch = clamp(h, 23);
    const cm = clamp(m, 59);
    const cs = clamp(s, 59);
    setH(String(ch));
    setM(String(cm));
    setS(String(cs));
    commit(String(ch), String(cm), String(cs));
  };

  const applyPreset = (preset: typeof PRESETS[number]) => {
    setH(String(preset.h));
    setM(String(preset.m));
    setS(String(preset.s));
    onTimeChange(preset.h, preset.m, preset.s);
  };

  return (
    <div className="st-time-input">
      <div className="st-input-fields">
        <div className="st-input-group">
          <label>Hours</label>
          <input
            type="number"
            min={0}
            max={23}
            value={h}
            disabled={disabled}
            onChange={(e) => { setH(e.target.value); commit(e.target.value, m, s); }}
            onBlur={handleBlur}
            placeholder="HH"
          />
        </div>
        <span className="st-time-sep">:</span>
        <div className="st-input-group">
          <label>Minutes</label>
          <input
            type="number"
            min={0}
            max={59}
            value={m}
            disabled={disabled}
            onChange={(e) => { setM(e.target.value); commit(h, e.target.value, s); }}
            onBlur={handleBlur}
            placeholder="MM"
          />
        </div>
        <span className="st-time-sep">:</span>
        <div className="st-input-group">
          <label>Seconds</label>
          <input
            type="number"
            min={0}
            max={59}
            value={s}
            disabled={disabled}
            onChange={(e) => { setS(e.target.value); commit(h, m, e.target.value); }}
            onBlur={handleBlur}
            placeholder="SS"
          />
        </div>
      </div>

      <div className="st-total-preview">
        Total: <strong>{formattedTotal}</strong>
      </div>

      <div className="st-presets">
        {PRESETS.map((preset) => (
          <button
            key={preset.label}
            className={`st-preset-chip ${hours === preset.h && minutes === preset.m && seconds === preset.s ? 'active' : ''}`}
            disabled={disabled}
            onClick={() => applyPreset(preset)}
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
}
