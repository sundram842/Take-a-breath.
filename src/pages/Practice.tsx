import { useParams, useNavigate } from 'react-router-dom';
import { useState, useMemo, useEffect, useRef } from 'react';
import { breathingTechniques } from '../data/techniques';
import { useApp } from '../context/AppContext';
import { useBreathingTimer } from '../hooks/useBreathingTimer';
import { useSound } from '../hooks/useSound';
import type { PracticeSession, MoodLevel } from '../types';
import BreathingCircle from '../components/BreathingCircle';
import MoodSelector from '../components/MoodSelector';
import { ArrowLeft, Play, Pause, Square, RotateCcw, Check, AlertTriangle } from 'lucide-react';

export default function Practice() {
  const { techniqueId } = useParams<{ techniqueId: string }>();
  const navigate = useNavigate();
  const { settings, addSession } = useApp();

  const technique = breathingTechniques.find((t) => t.id === techniqueId);
  const [duration, setDuration] = useState(settings.defaultDuration);
  const [moodBefore, setMoodBefore] = useState<MoodLevel | null>(null);
  const [moodAfter, setMoodAfter] = useState<MoodLevel | null>(null);
  const [saved, setSaved] = useState(false);
  const [showSteps, setShowSteps] = useState(true);

  const phases = useMemo(() => {
    if (!technique) return [];
    return settings.techniques[technique.id] ?? technique.phases;
  }, [technique, settings.techniques]);

  const timer = useBreathingTimer(phases, duration);
  const sound = useSound(settings.soundEnabled);

  // Start continuous sound for each phase, stop on pause/stop
  const prevPhaseIndex = useRef(-1);
  useEffect(() => {
    if (timer.isRunning && timer.currentPhaseIndex !== prevPhaseIndex.current) {
      prevPhaseIndex.current = timer.currentPhaseIndex;
      const phase = phases[timer.currentPhaseIndex];
      if (phase) {
        sound.startPhaseSound(timer.currentPhaseIndex, phase.name, phase.duration);
      }
    }
    // Stop sound when session pauses or stops
    if (!timer.isRunning) {
      if (prevPhaseIndex.current !== -1) {
        sound.stopCurrent();
      }
      if (!timer.isPaused) {
        prevPhaseIndex.current = -1;
      }
    }
  }, [timer.isRunning, timer.isPaused, timer.currentPhaseIndex, phases, sound]);

  // Play completion chime
  const completedRef = useRef(false);
  useEffect(() => {
    if (timer.isComplete && !completedRef.current) {
      completedRef.current = true;
      sound.playSessionComplete();
    }
    if (!timer.isComplete) {
      completedRef.current = false;
    }
  }, [timer.isComplete, sound]);

  // Cleanup on unmount
  useEffect(() => {
    return () => sound.reset();
  }, [sound]);

  if (!technique) {
    return (
      <div className="practice-page">
        <div className="empty-state">
          <h2>Technique not found</h2>
          <p>The breathing technique you're looking for doesn't exist.</p>
          <button className="btn-primary" onClick={() => navigate('/')}>Go Home</button>
        </div>
      </div>
    );
  }

  const handleSaveSession = () => {
    if (timer.totalElapsed < 5) return;
    const session: PracticeSession = {
      id: Date.now().toString(),
      techniqueId: technique.id,
      techniqueName: technique.name,
      date: new Date().toISOString().split('T')[0],
      duration: Math.round(timer.totalElapsed),
      cycles: timer.cycleCount,
      moodBefore,
      moodAfter,
      completedAt: new Date().toISOString(),
    };
    addSession(session);
    setSaved(true);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const isPreSession = !timer.isRunning && !timer.isPaused && !timer.isComplete;

  return (
    <div className="practice-page">
      {/* Header */}
      <div className="practice-header">
        <button className="back-btn" onClick={() => navigate('/')} aria-label="Go back">
          <ArrowLeft size={18} />
        </button>
        <div className="practice-title">
          <span className="practice-icon">{technique.icon}</span>
          <h1>{technique.name}</h1>
        </div>
      </div>

      {/* Safety banner */}
      {technique.contraindications.length > 0 && isPreSession && (
        <div className="safety-banner" role="alert">
          <AlertTriangle size={16} />
          <span>{technique.contraindications[0]}</span>
        </div>
      )}

      {/* Pre-session setup */}
      {isPreSession && (
        <div className="pre-session">
          <div className="guide-section">
            <button className="guide-toggle" onClick={() => setShowSteps(!showSteps)}>
              <span>How to practice</span>
              <span className="toggle-arrow">{showSteps ? '−' : '+'}</span>
            </button>
            {showSteps && (
              <ol className="steps-list" aria-label="Practice steps">
                {technique.steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            )}
          </div>

          <div className="duration-selector">
            <label id="duration-label">Session Length</label>
            <div className="duration-options" role="radiogroup" aria-labelledby="duration-label">
              {[5, 10, 15, 20].map((m) => (
                <button
                  key={m}
                  className={`duration-chip ${duration === m ? 'active' : ''}`}
                  onClick={() => setDuration(m)}
                  role="radio"
                  aria-checked={duration === m}
                >
                  {m} min
                </button>
              ))}
            </div>
          </div>

          <MoodSelector
            label="How are you feeling right now?"
            value={moodBefore}
            onChange={setMoodBefore}
          />
        </div>
      )}

      {/* Breathing visualizer */}
      <div className="breathing-visualizer">
        <BreathingCircle
          phase={timer.currentPhase}
          progress={timer.progress}
          overallProgress={timer.totalElapsed / timer.targetSeconds}
          isRunning={timer.isRunning}
          isComplete={timer.isComplete}
          phaseTimeLeft={timer.phaseTimeLeft}
          color={technique.color}
        />
      </div>

      {/* Stats */}
      {(timer.isRunning || timer.isPaused || timer.isComplete) && (
        <div className="practice-stats" aria-live="polite">
          <div className="stat-pill">
            <span className="stat-val">{formatTime(timer.totalElapsed)}</span>
            <span className="stat-lbl">Elapsed</span>
          </div>
          <div className="stat-pill">
            <span className="stat-val">{timer.cycleCount}</span>
            <span className="stat-lbl">Cycles</span>
          </div>
          <div className="stat-pill">
            <span className="stat-val">{formatTime(Math.max(0, timer.targetSeconds - timer.totalElapsed))}</span>
            <span className="stat-lbl">Remaining</span>
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="practice-controls">
        {isPreSession && (
          <button className="btn-primary btn-lg" onClick={timer.start} aria-label="Start breathing session">
            <Play size={22} />
            <span>Begin Session</span>
          </button>
        )}
        {timer.isRunning && (
          <div className="control-group">
            <button className="btn-secondary" onClick={timer.pause} aria-label="Pause">
              <Pause size={20} />
            </button>
            <button className="btn-ghost btn-danger" onClick={timer.stop} aria-label="Stop">
              <Square size={20} />
            </button>
          </div>
        )}
        {timer.isPaused && (
          <div className="control-group">
            <button className="btn-primary" onClick={timer.resume} aria-label="Resume">
              <Play size={20} />
              <span>Resume</span>
            </button>
            <button className="btn-ghost btn-danger" onClick={timer.stop} aria-label="Stop">
              <Square size={20} />
            </button>
          </div>
        )}
        {timer.isComplete && (
          <div className="post-session">
            <MoodSelector
              label="How do you feel now?"
              value={moodAfter}
              onChange={setMoodAfter}
            />
            <div className="control-group">
              {!saved ? (
                <button className="btn-primary" onClick={handleSaveSession} aria-label="Save session">
                  <Check size={18} />
                  <span>Save Session</span>
                </button>
              ) : (
                <span className="saved-msg">Session saved</span>
              )}
              <button className="btn-secondary" onClick={() => { timer.stop(); setSaved(false); setMoodAfter(null); }} aria-label="Practice again">
                <RotateCcw size={18} />
                <span>Again</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Phase indicators */}
      {(timer.isRunning || timer.isPaused) && (
        <div className="phase-bar" aria-label="Breathing phases">
          {phases.map((phase, i) => (
            <div
              key={i}
              className={`phase-chip ${i === timer.currentPhaseIndex && timer.isRunning ? 'active' : ''}`}
            >
              <span className="phase-name">{phase.label}</span>
              <span className="phase-dur">{phase.duration}s</span>
            </div>
          ))}
        </div>
      )}

      {/* Science brief */}
      {isPreSession && (
        <div className="science-brief">
          <h3>Why this works</h3>
          <p>{technique.scienceBrief}</p>
        </div>
      )}
    </div>
  );
}
