import { useCallback, useRef } from 'react';

/**
 * Continuous, neuroscience-informed breathing sounds.
 *
 * Each sound plays for the FULL duration of its phase:
 *
 * Inhale  — Continuous rising, airy wind. Filtered noise sweeping upward.
 *           Fills the entire inhale. Fade-in 400ms, fade-out 300ms.
 *
 * Exhale  — Continuous descending, ocean-like wash. Filtered noise sweeping down.
 *           Fills the entire exhale. Fade-in 300ms, long fade-out 600ms.
 *
 * Hold    — Very subtle, warm low drone. Barely audible continuous hum.
 *           Singing-bowl bell at the start, then near-silence sustained.
 *
 * Complete — Three-note singing bowl with natural decay.
 *
 * All sounds are stopped and replaced cleanly on each phase transition.
 */

let _audioCtx: AudioContext | null = null;

function getCtx(): AudioContext {
  if (!_audioCtx) _audioCtx = new AudioContext();
  if (_audioCtx.state === 'suspended') _audioCtx.resume();
  return _audioCtx;
}

// Nodes that are currently playing — tracked so we can stop them
interface ActiveNodes {
  sources: AudioBufferSourceNode[];
  oscillators: OscillatorNode[];
  gains: GainNode[];
}

function stopActive(active: ActiveNodes) {
  const ac = _audioCtx;
  if (!ac) return;
  const now = ac.currentTime;
  // Quick fade-out to avoid clicks
  for (const g of active.gains) {
    try {
      g.gain.cancelScheduledValues(now);
      g.gain.setValueAtTime(g.gain.value, now);
      g.gain.linearRampToValueAtTime(0, now + 0.15);
    } catch { /* already stopped */ }
  }
  // Stop sources after fade
  setTimeout(() => {
    for (const s of active.sources) { try { s.stop(); } catch { /* ok */ } }
    for (const o of active.oscillators) { try { o.stop(); } catch { /* ok */ } }
  }, 200);
}

// ── Noise buffer ────────────────────────────────────────────────────

function createNoiseBuffer(ac: AudioContext, seconds: number): AudioBuffer {
  const len = ac.sampleRate * seconds;
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}

// ── Continuous Inhale ───────────────────────────────────────────────

function startInhale(ac: AudioContext, dur: number): ActiveNodes {
  const now = ac.currentTime;
  const fadeIn = Math.min(0.4, dur * 0.15);
  const fadeOut = Math.min(0.3, dur * 0.1);
  const peakVol = 0.07;

  const noise = ac.createBufferSource();
  noise.buffer = createNoiseBuffer(ac, dur + 0.5);

  // Low-pass sweeps upward throughout — "opening" feel
  const lpf = ac.createBiquadFilter();
  lpf.type = 'lowpass';
  lpf.Q.setValueAtTime(1.0, now);
  lpf.frequency.setValueAtTime(180, now);
  lpf.frequency.linearRampToValueAtTime(700, now + dur * 0.8);
  lpf.frequency.linearRampToValueAtTime(500, now + dur);

  // High-pass removes rumble
  const hpf = ac.createBiquadFilter();
  hpf.type = 'highpass';
  hpf.frequency.setValueAtTime(80, now);

  // Gain: smooth rise, sustain, gentle exit
  const gain = ac.createGain();
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(peakVol, now + fadeIn);
  gain.gain.setValueAtTime(peakVol, now + dur - fadeOut);
  gain.gain.linearRampToValueAtTime(0, now + dur);

  noise.connect(hpf).connect(lpf).connect(gain).connect(ac.destination);
  noise.start(now);
  noise.stop(now + dur + 0.1);

  return { sources: [noise], oscillators: [], gains: [gain] };
}

// ── Continuous Exhale ───────────────────────────────────────────────

function startExhale(ac: AudioContext, dur: number): ActiveNodes {
  const now = ac.currentTime;
  const fadeIn = Math.min(0.3, dur * 0.1);
  const fadeOut = Math.min(0.6, dur * 0.2);
  const peakVol = 0.08;

  const noise = ac.createBufferSource();
  noise.buffer = createNoiseBuffer(ac, dur + 0.5);

  // Low-pass sweeps downward — "release / grounding"
  const lpf = ac.createBiquadFilter();
  lpf.type = 'lowpass';
  lpf.Q.setValueAtTime(0.8, now);
  lpf.frequency.setValueAtTime(550, now);
  lpf.frequency.linearRampToValueAtTime(200, now + dur * 0.6);
  lpf.frequency.linearRampToValueAtTime(120, now + dur);

  const hpf = ac.createBiquadFilter();
  hpf.type = 'highpass';
  hpf.frequency.setValueAtTime(50, now);

  // Gain: rises quickly, sustains, fades slowly
  const gain = ac.createGain();
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(peakVol, now + fadeIn);
  gain.gain.setValueAtTime(peakVol, now + dur - fadeOut);
  gain.gain.linearRampToValueAtTime(0, now + dur);

  noise.connect(hpf).connect(lpf).connect(gain).connect(ac.destination);
  noise.start(now);
  noise.stop(now + dur + 0.1);

  return { sources: [noise], oscillators: [], gains: [gain] };
}

// ── Continuous Hold ─────────────────────────────────────────────────

function startHold(ac: AudioContext, dur: number): ActiveNodes {
  const now = ac.currentTime;

  // Singing-bowl bell at the start
  const bell = ac.createOscillator();
  bell.type = 'sine';
  bell.frequency.setValueAtTime(174, now);

  const bellHarm = ac.createOscillator();
  bellHarm.type = 'sine';
  bellHarm.frequency.setValueAtTime(348, now);

  const bellGain = ac.createGain();
  const bellDecay = Math.min(1.5, dur * 0.6);
  bellGain.gain.setValueAtTime(0, now);
  bellGain.gain.linearRampToValueAtTime(0.04, now + 0.02);
  bellGain.gain.exponentialRampToValueAtTime(0.001, now + bellDecay);

  const bellGain2 = ac.createGain();
  bellGain2.gain.setValueAtTime(0, now);
  bellGain2.gain.linearRampToValueAtTime(0.012, now + 0.02);
  bellGain2.gain.exponentialRampToValueAtTime(0.001, now + bellDecay * 0.7);

  const bellLpf = ac.createBiquadFilter();
  bellLpf.type = 'lowpass';
  bellLpf.frequency.setValueAtTime(1200, now);
  bellLpf.frequency.exponentialRampToValueAtTime(400, now + bellDecay);

  bell.connect(bellGain).connect(bellLpf).connect(ac.destination);
  bellHarm.connect(bellGain2).connect(bellLpf);
  bell.start(now);
  bellHarm.start(now);
  bell.stop(now + bellDecay + 0.1);
  bellHarm.stop(now + bellDecay + 0.1);

  // Very subtle low drone — barely audible warmth
  const drone = ac.createOscillator();
  drone.type = 'sine';
  drone.frequency.setValueAtTime(110, now); // A2

  const droneGain = ac.createGain();
  const droneVol = 0.012;
  droneGain.gain.setValueAtTime(0, now);
  droneGain.gain.linearRampToValueAtTime(droneVol, now + 0.5);
  droneGain.gain.setValueAtTime(droneVol, now + dur - 0.3);
  droneGain.gain.linearRampToValueAtTime(0, now + dur);

  const droneLpf = ac.createBiquadFilter();
  droneLpf.type = 'lowpass';
  droneLpf.frequency.setValueAtTime(300, now);

  drone.connect(droneGain).connect(droneLpf).connect(ac.destination);
  drone.start(now);
  drone.stop(now + dur + 0.1);

  return {
    sources: [],
    oscillators: [bell, bellHarm, drone],
    gains: [bellGain, bellGain2, droneGain],
  };
}

// ── Session Complete ────────────────────────────────────────────────

function playCompletionBowl(ac: AudioContext) {
  const now = ac.currentTime;

  const bowl = (freq: number, offset: number, vol: number, dur: number) => {
    const o1 = ac.createOscillator();
    o1.type = 'sine';
    o1.frequency.setValueAtTime(freq, now + offset);

    const o2 = ac.createOscillator();
    o2.type = 'sine';
    o2.frequency.setValueAtTime(freq * 1.003, now + offset);

    const g1 = ac.createGain();
    g1.gain.setValueAtTime(0, now + offset);
    g1.gain.linearRampToValueAtTime(vol, now + offset + 0.03);
    g1.gain.exponentialRampToValueAtTime(0.001, now + offset + dur);

    const g2 = ac.createGain();
    g2.gain.setValueAtTime(0, now + offset);
    g2.gain.linearRampToValueAtTime(vol * 0.3, now + offset + 0.03);
    g2.gain.exponentialRampToValueAtTime(0.001, now + offset + dur * 0.8);

    const lp = ac.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1800, now + offset);
    lp.frequency.exponentialRampToValueAtTime(500, now + offset + dur);

    o1.connect(g1).connect(lp).connect(ac.destination);
    o2.connect(g2).connect(lp);
    o1.start(now + offset);
    o2.start(now + offset);
    o1.stop(now + offset + dur);
    o2.stop(now + offset + dur);
  };

  bowl(220, 0, 0.05, 2.5);
  bowl(330, 0.8, 0.04, 2.5);
  bowl(440, 1.6, 0.05, 3.0);
}

// ── Hook ────────────────────────────────────────────────────────────

export function useSound(enabled: boolean) {
  const activeRef = useRef<ActiveNodes | null>(null);
  const lastPhaseRef = useRef<number>(-1);

  const stopCurrent = useCallback(() => {
    if (activeRef.current) {
      stopActive(activeRef.current);
      activeRef.current = null;
    }
  }, []);

  const startPhaseSound = useCallback((phaseIndex: number, phaseName: string, phaseDuration: number) => {
    if (!enabled) return;
    if (phaseIndex === lastPhaseRef.current) return;
    lastPhaseRef.current = phaseIndex;

    // Stop previous phase sound
    stopCurrent();

    const ac = getCtx();

    switch (phaseName) {
      case 'inhale':
        activeRef.current = startInhale(ac, phaseDuration);
        break;
      case 'exhale':
        activeRef.current = startExhale(ac, phaseDuration);
        break;
      case 'hold':
      case 'holdAfterExhale':
        activeRef.current = startHold(ac, phaseDuration);
        break;
    }
  }, [enabled, stopCurrent]);

  const playSessionComplete = useCallback(() => {
    if (!enabled) return;
    stopCurrent();
    playCompletionBowl(getCtx());
  }, [enabled, stopCurrent]);

  const reset = useCallback(() => {
    stopCurrent();
    lastPhaseRef.current = -1;
  }, [stopCurrent]);

  return { startPhaseSound, stopCurrent, playSessionComplete, reset };
}
