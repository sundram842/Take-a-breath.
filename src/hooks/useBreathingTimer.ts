import { useState, useRef, useCallback, useEffect } from 'react';
import type { BreathPhase } from '../types';

interface TimerState {
  isRunning: boolean;
  isPaused: boolean;
  currentPhaseIndex: number;
  phaseTimeLeft: number;
  totalElapsed: number;
  cycleCount: number;
  progress: number; // 0 to 1 within current phase
}

export function useBreathingTimer(phases: BreathPhase[], targetDuration: number) {
  const [state, setState] = useState<TimerState>({
    isRunning: false,
    isPaused: false,
    currentPhaseIndex: 0,
    phaseTimeLeft: phases[0]?.duration ?? 0,
    totalElapsed: 0,
    cycleCount: 0,
    progress: 0,
  });

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  const phasesRef = useRef(phases);
  phasesRef.current = phases;

  const targetSeconds = targetDuration * 60;

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const tick = useCallback(() => {
    setState((prev) => {
      const currentPhases = phasesRef.current;
      let { currentPhaseIndex, phaseTimeLeft, totalElapsed, cycleCount } = prev;

      totalElapsed += 0.1;
      phaseTimeLeft -= 0.1;

      if (phaseTimeLeft <= 0.05) {
        currentPhaseIndex++;
        if (currentPhaseIndex >= currentPhases.length) {
          currentPhaseIndex = 0;
          cycleCount++;
        }
        phaseTimeLeft = currentPhases[currentPhaseIndex].duration;
      }

      const currentPhaseDuration = currentPhases[currentPhaseIndex].duration;
      const progress = 1 - phaseTimeLeft / currentPhaseDuration;

      if (totalElapsed >= targetSeconds) {
        return {
          ...prev,
          isRunning: false,
          isPaused: false,
          totalElapsed,
          cycleCount,
          progress: 1,
        };
      }

      return {
        ...prev,
        currentPhaseIndex,
        phaseTimeLeft,
        totalElapsed,
        cycleCount,
        progress,
      };
    });
  }, [targetSeconds]);

  useEffect(() => {
    if (!state.isRunning && intervalRef.current) {
      clearTimer();
    }
  }, [state.isRunning, clearTimer]);

  const start = useCallback(() => {
    clearTimer();
    setState({
      isRunning: true,
      isPaused: false,
      currentPhaseIndex: 0,
      phaseTimeLeft: phasesRef.current[0]?.duration ?? 0,
      totalElapsed: 0,
      cycleCount: 0,
      progress: 0,
    });
    intervalRef.current = setInterval(tick, 100);
  }, [clearTimer, tick]);

  const pause = useCallback(() => {
    clearTimer();
    setState((prev) => ({ ...prev, isPaused: true, isRunning: false }));
  }, [clearTimer]);

  const resume = useCallback(() => {
    setState((prev) => ({ ...prev, isPaused: false, isRunning: true }));
    intervalRef.current = setInterval(tick, 100);
  }, [tick]);

  const stop = useCallback(() => {
    clearTimer();
    setState({
      isRunning: false,
      isPaused: false,
      currentPhaseIndex: 0,
      phaseTimeLeft: phasesRef.current[0]?.duration ?? 0,
      totalElapsed: 0,
      cycleCount: 0,
      progress: 0,
    });
  }, [clearTimer]);

  useEffect(() => {
    return clearTimer;
  }, [clearTimer]);

  const currentPhase = phases[state.currentPhaseIndex];
  const isComplete = !state.isRunning && !state.isPaused && state.totalElapsed >= targetSeconds;

  return {
    ...state,
    currentPhase,
    isComplete,
    start,
    pause,
    resume,
    stop,
    targetSeconds,
  };
}
