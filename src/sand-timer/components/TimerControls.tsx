import { Play, Pause, RotateCcw } from 'lucide-react';
import type { TimerStatus } from '../hooks/useSandTimer';

interface TimerControlsProps {
  status: TimerStatus;
  canStart: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
}

export default function TimerControls({ status, canStart, onStart, onPause, onReset }: TimerControlsProps) {
  return (
    <div className="st-controls">
      {status === 'running' ? (
        <button className="st-ctrl-btn st-ctrl-pause" onClick={onPause}>
          <Pause size={20} />
          <span>Pause</span>
        </button>
      ) : (
        <button
          className="st-ctrl-btn st-ctrl-start"
          onClick={onStart}
          disabled={!canStart}
        >
          <Play size={20} />
          <span>{status === 'paused' ? 'Resume' : 'Start'}</span>
        </button>
      )}

      <button
        className="st-ctrl-btn st-ctrl-reset"
        onClick={onReset}
        disabled={status === 'idle'}
      >
        <RotateCcw size={18} />
        <span>Reset</span>
      </button>
    </div>
  );
}
