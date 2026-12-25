import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Web Audio API sports-car engine synthesizer tuned for laptop/desktop speakers.
 * Reacts to scroll velocity:
 * - Idle: soft low hum
 * - Slow scroll: gentle low-RPM acceleration
 * - Fast scroll: louder, higher-RPM revving
 */
export function useEngineAudio() {
  const [enabled, setEnabled] = useState(true);
  const [unlocked, setUnlocked] = useState(false);
  const [throttle, setThrottle] = useState(0); // 0..1

  const ctxRef = useRef(null);
  const oscMainRef = useRef(null);
  const oscHarmonicRef = useRef(null);
  const filterRef = useRef(null);
  const gainRef = useRef(null);

  const targetThrottleRef = useRef(0);
  const currentThrottleRef = useRef(0);
  const lastScrollYRef = useRef(
    typeof window !== 'undefined' ? window.scrollY : 0
  );
  const lastTimeRef = useRef(0);
  const decayTimerRef = useRef(null);
  const rafRef = useRef(null);

  const ensureAudio = useCallback(() => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      const ctx = new AudioCtx();
      const oscMain = ctx.createOscillator();
      const oscHarmonic = ctx.createOscillator();
      const harmonicGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const masterGain = ctx.createGain();

      // Audible mid-bass sports engine timbre
      oscMain.type = 'sawtooth';
      oscMain.frequency.value = 92;

      oscHarmonic.type = 'triangle';
      oscHarmonic.frequency.value = 184;
      harmonicGain.gain.value = 0.45;

      filter.type = 'lowpass';
      filter.frequency.value = 340;
      filter.Q.value = 4.0;

      masterGain.gain.value = 0.0001;

      oscMain.connect(filter);
      oscHarmonic.connect(harmonicGain);
      harmonicGain.connect(filter);
      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      oscMain.start();
      oscHarmonic.start();

      ctxRef.current = ctx;
      oscMainRef.current = oscMain;
      oscHarmonicRef.current = oscHarmonic;
      filterRef.current = filter;
      gainRef.current = masterGain;
    }

    if (ctxRef.current.state === 'suspended') {
      ctxRef.current
        .resume()
        .then(() => setUnlocked(true))
        .catch(() => {});
    } else if (ctxRef.current.state === 'running') {
      setUnlocked(true);
    }
  }, []);

  // Unlock AudioContext on first user gesture
  useEffect(() => {
    if (!enabled) return undefined;

    const handleGesture = () => {
      ensureAudio();
    };

    window.addEventListener('pointerdown', handleGesture, { passive: true });
    window.addEventListener('mousedown', handleGesture, { passive: true });
    window.addEventListener('click', handleGesture, { passive: true });
    window.addEventListener('keydown', handleGesture, { passive: true });
    window.addEventListener('touchstart', handleGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleGesture);
      window.removeEventListener('mousedown', handleGesture);
      window.removeEventListener('click', handleGesture);
      window.removeEventListener('keydown', handleGesture);
      window.removeEventListener('touchstart', handleGesture);
    };
  }, [enabled, ensureAudio]);

  // Track scroll velocity -> targetThrottle
  useEffect(() => {
    lastTimeRef.current = performance.now();

    const onScroll = () => {
      if (enabled && ctxRef.current?.state === 'suspended') {
        ctxRef.current
          .resume()
          .then(() => setUnlocked(true))
          .catch(() => {});
      }

      const now = performance.now();
      const dt = Math.max(16, now - lastTimeRef.current);
      const dy = Math.abs(window.scrollY - lastScrollYRef.current);
      const velocity = dy / dt; // px/ms

      lastScrollYRef.current = window.scrollY;
      lastTimeRef.current = now;

      const normalized = Math.min(1, Math.max(0.12, velocity / 2.2));
      targetThrottleRef.current = normalized;

      if (decayTimerRef.current) {
        window.clearTimeout(decayTimerRef.current);
      }
      decayTimerRef.current = window.setTimeout(() => {
        targetThrottleRef.current = 0;
      }, 150);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (decayTimerRef.current) {
        window.clearTimeout(decayTimerRef.current);
      }
    };
  }, [enabled]);

  // Modulate pitch, filter & volume smoothly
  useEffect(() => {
    let frame = 0;

    const tick = () => {
      currentThrottleRef.current +=
        (targetThrottleRef.current - currentThrottleRef.current) * 0.16;

      const t = currentThrottleRef.current;
      frame += 1;
      if (frame % 2 === 0) {
        setThrottle(t);
      }

      if (
        ctxRef.current &&
        ctxRef.current.state === 'running' &&
        oscMainRef.current &&
        oscHarmonicRef.current &&
        filterRef.current &&
        gainRef.current
      ) {
        const now = ctxRef.current.currentTime;
        if (!enabled) {
          gainRef.current.gain.setTargetAtTime(0.0001, now, 0.05);
        } else {
          // Idle: 92Hz -> Fast rev: 285Hz
          const freq = 92 + t * 193;
          const cutoff = 320 + t * 1550;
          // Quiet idle (0.025), slow scroll (0.08-0.14), fast scroll (0.34)
          const vol = t < 0.04 ? 0.025 : 0.05 + t * 0.29;

          oscMainRef.current.frequency.setTargetAtTime(freq, now, 0.04);
          oscHarmonicRef.current.frequency.setTargetAtTime(freq * 2, now, 0.04);
          filterRef.current.frequency.setTargetAtTime(cutoff, now, 0.05);
          gainRef.current.gain.setTargetAtTime(vol, now, 0.05);
        }
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [enabled]);

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const toggleAudio = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      if (next) {
        ensureAudio();
      }
      return next;
    });
  }, [ensureAudio]);

  return { enabled, unlocked, toggleAudio, throttle, ensureAudio };
}
