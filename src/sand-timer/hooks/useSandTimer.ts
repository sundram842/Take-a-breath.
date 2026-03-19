import { useReducer, useRef, useCallback, useEffect } from 'react';

export type TimerStatus = 'idle' | 'running' | 'paused';

interface TimerState {
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
  remainingSeconds: number;
  status: TimerStatus;
}

type TimerAction =
  | { type: 'SET_TIME'; hours: number; minutes: number; seconds: number }
  | { type: 'TICK'; remaining: number }
  | { type: 'START' }
  | { type: 'PAUSE' }
  | { type: 'RESET' }
  | { type: 'COMPLETE' };

function timerReducer(state: TimerState, action: TimerAction): TimerState {
  switch (action.type) {
    case 'SET_TIME': {
      const total = action.hours * 3600 + action.minutes * 60 + action.seconds;
      return {
        ...state,
        hours: action.hours,
        minutes: action.minutes,
        seconds: action.seconds,
        totalSeconds: total,
        remainingSeconds: total,
        status: 'idle',
      };
    }
    case 'START':
      return { ...state, status: 'running' };
    case 'PAUSE':
      return { ...state, status: 'paused' };
    case 'TICK':
      return { ...state, remainingSeconds: action.remaining };
    case 'RESET':
      return { ...state, remainingSeconds: state.totalSeconds, status: 'idle' };
    case 'COMPLETE':
      return { ...state, remainingSeconds: 0, status: 'idle' };
    default:
      return state;
  }
}

const INITIAL_STATE: TimerState = {
  hours: 0,
  minutes: 5,
  seconds: 0,
  totalSeconds: 300,
  remainingSeconds: 300,
  status: 'idle',
};

export function useSandTimer() {
  const [state, dispatch] = useReducer(timerReducer, INITIAL_STATE);
  const endTimeRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const tick = useCallback(() => {
    if (endTimeRef.current === null) return;

    const now = Date.now();
    const remaining = Math.max(0, Math.round((endTimeRef.current - now) / 1000));

    dispatch({ type: 'TICK', remaining });

    if (remaining <= 0) {
      dispatch({ type: 'COMPLETE' });
      endTimeRef.current = null;
      rafRef.current = null;
      return;
    }

    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const setTime = useCallback((hours: number, minutes: number, seconds: number) => {
    dispatch({ type: 'SET_TIME', hours, minutes, seconds });
  }, []);

  const start = useCallback(() => {
    if (state.remainingSeconds <= 0) return;

    endTimeRef.current = Date.now() + state.remainingSeconds * 1000;
    dispatch({ type: 'START' });
    rafRef.current = requestAnimationFrame(tick);
  }, [state.remainingSeconds, tick]);

  const pause = useCallback(() => {
    dispatch({ type: 'PAUSE' });
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    endTimeRef.current = null;
  }, []);

  const reset = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    endTimeRef.current = null;
    dispatch({ type: 'RESET' });
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const progress = state.totalSeconds > 0
    ? 1 - state.remainingSeconds / state.totalSeconds
    : 0;

  const formatTime = (totalSec: number) => {
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return {
    ...state,
    progress,
    formattedRemaining: formatTime(state.remainingSeconds),
    formattedTotal: formatTime(state.totalSeconds),
    setTime,
    start,
    pause,
    reset,
    canStart: state.totalSeconds > 0 && state.status !== 'running',
  };
}
