import { useEffect, useRef } from 'react';
import { useSandTimer } from './hooks/useSandTimer';
import Hourglass from './components/Hourglass';
import TimeInput from './components/TimeInput';
import TimerControls from './components/TimerControls';

export default function SandTimerPage() {
  const timer = useSandTimer();
  const completedRef = useRef(false);

  // Sound alert when timer completes
  useEffect(() => {
    if (timer.status === 'idle' && timer.progress >= 1 && !completedRef.current) {
      completedRef.current = true;
      // Play a short beep using Web Audio API
      try {
        const ctx = new AudioContext();
        for (let i = 0; i < 3; i++) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.frequency.value = 800;
          gain.gain.value = 0.15;
          osc.start(ctx.currentTime + i * 0.25);
          osc.stop(ctx.currentTime + i * 0.25 + 0.15);
        }
      } catch {
        // Audio not available
      }
    }
    if (timer.status === 'running') {
      completedRef.current = false;
    }
  }, [timer.status, timer.progress]);

  const isComplete = timer.status === 'idle' && timer.progress >= 1;

  return (
    <div className="st-page">
      <h1>Sand Timer</h1>
      <p className="page-subtitle">Set your time and watch the sand flow</p>

      <div className="st-layout">
        {/* Left: Hourglass visualization */}
        <div className="st-visual-section">
          <div className={`st-hourglass-wrapper ${isComplete ? 'st-complete' : ''}`}>
            <Hourglass progress={timer.progress} status={timer.status} />
          </div>

          {/* Countdown display */}
          <div className={`st-countdown ${timer.status === 'running' ? 'st-countdown-active' : ''}`}>
            {timer.formattedRemaining}
          </div>

          {/* Progress bar */}
          <div className="st-progress-bar">
            <div
              className="st-progress-fill"
              style={{ width: `${timer.progress * 100}%` }}
            />
          </div>
          <div className="st-progress-label">
            {Math.round(timer.progress * 100)}% elapsed
          </div>

          {isComplete && (
            <div className="st-complete-msg">
              Time's up!
            </div>
          )}
        </div>

        {/* Right: Controls */}
        <div className="st-control-section">
          <TimeInput
            hours={timer.hours}
            minutes={timer.minutes}
            seconds={timer.seconds}
            status={timer.status}
            formattedTotal={timer.formattedTotal}
            onTimeChange={timer.setTime}
          />

          <TimerControls
            status={timer.status}
            canStart={timer.canStart}
            onStart={timer.start}
            onPause={timer.pause}
            onReset={timer.reset}
          />
        </div>
      </div>
    </div>
  );
}
