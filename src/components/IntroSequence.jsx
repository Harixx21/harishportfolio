import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import introVideo from '../assets/intro-video.mp4';

/**
 * Full-screen cinematic video introduction sequence.
 * Auto-plays muted for reliable browser playback, with unmute, progress bar,
 * and automatic transition into the portfolio on video end.
 */
export function IntroSequence({ onComplete }) {
  const shouldReduceMotion = useReducedMotion();
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) {
      onComplete();
      return undefined;
    }

    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {});
    }
    return undefined;
  }, [shouldReduceMotion, onComplete]);

  if (shouldReduceMotion) {
    return null;
  }

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress(Math.min(100, (video.currentTime / video.duration) * 100));
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !muted;
    setMuted(!muted);
  };

  return (
    <AnimatePresence>
      <motion.div
        key="video-intro"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-black select-none"
      >
        {/* Full-screen Cinematic Video */}
        <video
          ref={videoRef}
          src={introVideo}
          autoPlay
          muted={muted}
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          onEnded={onComplete}
          onError={onComplete}
          className="absolute inset-0 h-full w-full origin-top scale-[1.16] object-cover"
        />

        {/* Subtle top & bottom gradient for crisp controls */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 to-transparent"
        />

        {/* Top Bar: Identity & Controls */}
        <div className="relative z-10 flex items-center justify-between px-4 py-4 sm:px-8">
          <div className="flex items-center gap-2.5 rounded-full border border-white/15 bg-black/55 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-200 uppercase sm:text-xs">
              HARISHKUMAR R // INTRO
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute intro video' : 'Mute intro video'}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3.5 py-1.5 font-mono text-[10px] tracking-wider text-zinc-200 uppercase backdrop-blur-md transition-colors hover:border-sky-400/60 hover:text-white"
            >
              {muted ? (
                <VolumeX className="h-3.5 w-3.5 text-zinc-400" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-sky-400" />
              )}
              <span>{muted ? 'Unmute' : 'Sound On'}</span>
            </button>

            <button
              type="button"
              onClick={onComplete}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-4 py-1.5 font-mono text-[10px] tracking-widest text-zinc-100 uppercase backdrop-blur-md transition-colors hover:border-sky-400/60 hover:bg-sky-500/20 sm:text-[11px]"
            >
              <span>Skip Intro</span>
              <ArrowRight className="h-3.5 w-3.5 text-sky-400" />
            </button>
          </div>
        </div>

        {/* Bottom Progress Bar */}
        <div className="relative z-10 px-4 pb-5 sm:px-8">
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
            <div
              style={{ width: `${progress}%` }}
              className="h-full rounded-full bg-gradient-to-r from-violet-500 via-blue-500 to-sky-400 transition-[width] duration-150"
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
