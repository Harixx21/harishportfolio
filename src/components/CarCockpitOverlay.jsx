import { useCallback, useRef, useState } from 'react';
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { RotateCcw, Volume2, VolumeX } from 'lucide-react';
import carCockpit from '../assets/car-cockpit.jpg';
import { useEngineAudio } from '../hooks/useEngineAudio';

const ROUTE_STAGES = [
  { threshold: 0, code: '01', name: 'Dindigul Dusk', baseSpeed: 35 },
  { threshold: 0.25, code: '02', name: 'Rain Highway', baseSpeed: 55 },
  { threshold: 0.52, code: '03', name: 'Ghat Ascent', baseSpeed: 48 },
  { threshold: 0.76, code: '04', name: 'Tech Expressway', baseSpeed: 72 },
];

const LEFT_WHEEL_BUTTONS = [
  { id: 'hero', label: 'Hero' },
  { id: 'journey', label: 'Journey' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
];

const RIGHT_WHEEL_BUTTONS = [
  { id: 'experience', label: 'Exp' },
  { id: 'future', label: 'Future' },
  { id: 'contact', label: 'Contact' },
];

const WHEEL_CX = 682;
const WHEEL_CY = 655;

function jumpToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function getSvgAngle(svgEl, clientX, clientY) {
  if (!svgEl) return 0;
  const ctm = svgEl.getScreenCTM();
  if (!ctm) return 0;
  const pt = svgEl.createSVGPoint();
  pt.x = clientX;
  pt.y = clientY;
  const svgPt = pt.matrixTransform(ctm.inverse());
  return (Math.atan2(svgPt.y - WHEEL_CY, svgPt.x - WHEEL_CX) * 180) / Math.PI;
}

/**
 * Photorealistic first-person Porsche cockpit POV for Desktop, Tablet & Mobile:
 * - Turn steering wheel RIGHT (clockwise) -> scrolls page UP
 * - Turn steering wheel LEFT (counter-clockwise) -> scrolls page DOWN
 * - Standard scrolling also rotates the wheel and drives through the 4 roads
 */
export function CarCockpitOverlay({ onReplayIntro }) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.001,
  });

  const {
    enabled: audioEnabled,
    unlocked: audioUnlocked,
    toggleAudio,
    throttle,
    ensureAudio,
  } = useEngineAudio();

  const [route, setRoute] = useState(ROUTE_STAGES[0]);
  const [wheelAngle, setWheelAngle] = useState(0);

  const isDraggingRef = useRef(false);
  const activeSvgRef = useRef(null);
  const lastPointerAngleRef = useRef(0);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    let current = ROUTE_STAGES[0];
    for (const stage of ROUTE_STAGES) {
      if (latest >= stage.threshold) {
        current = stage;
      }
    }
    if (current.code !== route.code) {
      setRoute(current);
    }

    if (!isDraggingRef.current) {
      const angle = Math.sin(latest * Math.PI * 5) * 28;
      setWheelAngle(angle);
    }
  });

  const handleWheelPointerDown = useCallback(
    (e) => {
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      ensureAudio();
      const svgEl = e.currentTarget.ownerSVGElement;
      activeSvgRef.current = svgEl;
      lastPointerAngleRef.current = getSvgAngle(svgEl, e.clientX, e.clientY);
      isDraggingRef.current = true;
    },
    [ensureAudio]
  );

  const handleWheelPointerMove = useCallback((e) => {
    if (!isDraggingRef.current || !activeSvgRef.current) return;

    const currentAngle = getSvgAngle(
      activeSvgRef.current,
      e.clientX,
      e.clientY
    );
    let delta = currentAngle - lastPointerAngleRef.current;

    // Handle -180 / +180 wrap-around smoothly for continuous 360+ turning
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;

    lastPointerAngleRef.current = currentAngle;

    // Free continuous rotation (no 75-degree clamp)
    setWheelAngle((prev) => prev + delta);

    // Turn RIGHT (+delta) -> scroll UP (-y); Turn LEFT (-delta) -> scroll DOWN (+y)
    window.scrollBy({
      top: -delta * 8,
      behavior: 'auto',
    });
  }, []);

  const handleWheelPointerUp = useCallback((e) => {
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    isDraggingRef.current = false;
    activeSvgRef.current = null;
  }, []);

  const rpmPercent = Math.round(12 + throttle * 88);
  const liveSpeed = Math.round(route.baseSpeed + throttle * 95);
  const liveRpm = (1.1 + throttle * 6.4).toFixed(1);

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden select-none">
      {/* Desktop & Tablet: Full Photorealistic Porsche Cockpit */}
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="hidden h-full w-full md:block"
        aria-hidden="true"
      >
        <defs>
          <filter id="windshield-soft" x="-2%" y="-2%" width="104%" height="104%">
            <feGaussianBlur stdDeviation="2" />
          </filter>
          <mask id="cockpit-windshield-mask">
            <rect width="1600" height="900" fill="white" />
            <path
              d="M 384 200 Q 540 166 960 160 Q 1340 156 1558 180 L 1435 488 Q 1240 462 1030 446 Q 995 438 960 446 Q 710 456 478 470 Z"
              fill="black"
              filter={shouldReduceMotion ? undefined : 'url(#windshield-soft)'}
            />
            <path
              d="M 0 175 L 285 222 L 348 445 L 295 422 L 0 432 Z"
              fill="black"
              filter={shouldReduceMotion ? undefined : 'url(#windshield-soft)'}
            />
          </mask>

          <clipPath id="steering-wheel-clip">
            <path
              clipRule="evenodd"
              d="M 682 461 A 194 194 0 1 0 682 849 A 194 194 0 1 0 682 461 Z M 682 498 A 157 157 0 1 1 682 812 A 157 157 0 1 1 682 498 Z"
            />
            <circle cx="682" cy="655" r="62" />
            <rect x="505" y="624" width="135" height="58" rx="12" />
            <rect x="724" y="624" width="135" height="58" rx="12" />
            <rect x="652" y="700" width="60" height="130" rx="12" />
          </clipPath>
        </defs>

        <image
          href={carCockpit}
          width="1600"
          height="900"
          preserveAspectRatio="none"
          mask="url(#cockpit-windshield-mask)"
        />

        {/* Rotating Original Porsche Steering Wheel + Interactive Rim Grab + Buttons */}
        <g
          transform={
            shouldReduceMotion ? undefined : `rotate(${wheelAngle} 682 655)`
          }
        >
          <g clipPath="url(#steering-wheel-clip)">
            <image
              href={carCockpit}
              width="1600"
              height="900"
              preserveAspectRatio="none"
            />
          </g>

          {/* Draggable Steering Rim (Turn Right = Up, Turn Left = Down) */}
          <circle
            cx="682"
            cy="655"
            r="175"
            fill="none"
            stroke="transparent"
            strokeWidth="44"
            onPointerDown={handleWheelPointerDown}
            onPointerMove={handleWheelPointerMove}
            onPointerUp={handleWheelPointerUp}
            onPointerCancel={handleWheelPointerUp}
            className="pointer-events-auto cursor-grab touch-none active:cursor-grabbing"
          />

          <foreignObject
            x="522"
            y="622"
            width="92"
            height="62"
            className="pointer-events-auto"
          >
            <div
              xmlns="http://www.w3.org/1999/xhtml"
              className="grid h-full w-full grid-cols-2 gap-1 rounded-lg border border-white/15 bg-black/80 p-1 shadow-[inset_0_0_10px_rgba(56,189,248,0.18)] backdrop-blur-sm"
            >
              {LEFT_WHEEL_BUTTONS.map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => jumpToSection(btn.id)}
                  className="cursor-pointer truncate rounded border border-white/10 bg-white/[0.06] px-1 font-mono text-[8px] font-medium text-zinc-100 uppercase transition-colors hover:border-sky-400/70 hover:bg-sky-500/25 hover:text-white"
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </foreignObject>

          <foreignObject
            x="748"
            y="622"
            width="94"
            height="62"
            className="pointer-events-auto"
          >
            <div
              xmlns="http://www.w3.org/1999/xhtml"
              className="grid h-full w-full grid-cols-2 gap-1 rounded-lg border border-white/15 bg-black/80 p-1 shadow-[inset_0_0_10px_rgba(139,92,246,0.2)] backdrop-blur-sm"
            >
              {RIGHT_WHEEL_BUTTONS.map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => jumpToSection(btn.id)}
                  className="cursor-pointer truncate rounded border border-white/10 bg-white/[0.06] px-1 font-mono text-[8px] font-medium text-zinc-100 uppercase transition-colors hover:border-violet-400/70 hover:bg-violet-500/25 hover:text-white"
                >
                  {btn.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  ensureAudio();
                  if (audioEnabled && !audioUnlocked) return;
                  toggleAudio();
                }}
                title={audioEnabled ? 'Mute Engine Sound' : 'Enable Engine Sound'}
                className={`inline-flex cursor-pointer items-center justify-center gap-0.5 rounded border px-1 font-mono text-[7.5px] font-medium uppercase transition-colors ${
                  audioEnabled
                    ? 'border-sky-400/60 bg-sky-500/25 text-sky-200'
                    : 'border-white/15 bg-white/5 text-zinc-400'
                }`}
              >
                {audioEnabled ? (
                  <Volume2 className="h-2.5 w-2.5 shrink-0" />
                ) : (
                  <VolumeX className="h-2.5 w-2.5 shrink-0" />
                )}
                <span>{audioEnabled ? (audioUnlocked ? 'Rev' : 'Tap') : 'Mute'}</span>
              </button>
            </div>
          </foreignObject>

          {onReplayIntro && (
            <foreignObject
              x="718"
              y="698"
              width="52"
              height="38"
              className="pointer-events-auto"
            >
              <div
                xmlns="http://www.w3.org/1999/xhtml"
                className="flex h-full w-full items-center justify-center"
              >
                <button
                  type="button"
                  onClick={onReplayIntro}
                  title="Replay Intro Animation"
                  className="inline-flex h-8 w-12 cursor-pointer flex-col items-center justify-center rounded-full border border-emerald-400/50 bg-black/85 font-mono text-[7px] text-emerald-300 uppercase shadow-[0_0_12px_rgba(52,211,153,0.3)] transition-colors hover:bg-emerald-500/25"
                >
                  <RotateCcw className="h-2.5 w-2.5" />
                  <span>Intro</span>
                </button>
              </div>
            </foreignObject>
          )}
        </g>

        {/* CENTER INFOTAINMENT SCREEN */}
        <foreignObject x="930" y="550" width="234" height="92">
          <div
            xmlns="http://www.w3.org/1999/xhtml"
            className="flex h-full w-full flex-col justify-between overflow-hidden rounded-lg border border-sky-400/30 bg-zinc-950/90 p-2.5 shadow-[inset_0_0_14px_rgba(56,189,248,0.18)]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[8px] tracking-widest text-sky-400 uppercase">
                ROUTE {route.code}
              </span>
              <span className="font-mono text-[8px] text-emerald-400">
                {liveSpeed} KM/H
              </span>
            </div>
            <p className="truncate font-display text-xs font-semibold text-white">
              {route.name}
            </p>
            <div>
              <div className="mb-1 flex justify-between font-mono text-[7px] text-zinc-400 uppercase">
                <span>Turn Wheel: L↓ / R↑</span>
                <span>{liveRpm}k RPM</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  style={{ width: `${rpmPercent}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 via-violet-500 to-rose-500 transition-[width] duration-75"
                />
              </div>
            </div>
          </div>
        </foreignObject>
      </svg>

      {/* Mobile: Full Enclosed Porsche Cabin POV tuned for portrait phones (< md) */}
      <div className="flex h-full flex-col justify-between md:hidden">
        {/* Top Real Porsche Roof Headliner */}
        <div className="relative h-[13dvh] min-h-[76px] max-h-[110px] w-full overflow-hidden">
          <svg
            viewBox="380 0 840 175"
            preserveAspectRatio="xMidYMin slice"
            className="h-full w-full"
            aria-hidden="true"
          >
            <image
              href={carCockpit}
              width="1600"
              height="900"
              preserveAspectRatio="none"
            />
          </svg>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-b from-transparent to-black/40" />
        </div>

        {/* Left & Right A-Pillar Cabin Edges */}
        <div className="pointer-events-none fixed inset-y-0 left-0 w-3 bg-gradient-to-r from-black/85 via-zinc-950/50 to-transparent" />
        <div className="pointer-events-none fixed inset-y-0 right-0 w-3 bg-gradient-to-l from-black/85 via-zinc-950/50 to-transparent" />

        {/* Bottom Real Porsche Dashboard + Full Turnable Steering Wheel + Infotainment */}
        <div className="relative w-full bg-black">
          <div className="pointer-events-none absolute -top-6 inset-x-0 h-6 bg-gradient-to-t from-black/80 to-transparent" />
          <svg
            ref={mobileSvgRef}
            viewBox="445 450 740 435"
            preserveAspectRatio="xMidYMax meet"
            className="h-[34dvh] min-h-[210px] max-h-[270px] w-full"
            aria-hidden="true"
          >
            <defs>
              <mask id="mobile-cockpit-mask">
                <rect x="445" y="450" width="740" height="435" fill="white" />
                <rect x="445" y="450" width="740" height="16" fill="black" />
              </mask>
              <clipPath id="mobile-wheel-clip">
                <path
                  clipRule="evenodd"
                  d="M 682 461 A 194 194 0 1 0 682 849 A 194 194 0 1 0 682 461 Z M 682 498 A 157 157 0 1 1 682 812 A 157 157 0 1 1 682 498 Z"
                />
                <circle cx="682" cy="655" r="62" />
                <rect x="505" y="624" width="135" height="58" rx="12" />
                <rect x="724" y="624" width="135" height="58" rx="12" />
                <rect x="652" y="700" width="60" height="130" rx="12" />
              </clipPath>
            </defs>

            <image
              href={carCockpit}
              width="1600"
              height="900"
              preserveAspectRatio="none"
              mask="url(#mobile-cockpit-mask)"
            />

            {/* Rotating Steering Wheel + Touch-Turn Rim + Integrated Button Pods */}
            <g
              transform={
                shouldReduceMotion
                  ? undefined
                  : `rotate(${wheelAngle} 682 655)`
              }
            >
              <g clipPath="url(#mobile-wheel-clip)">
                <image
                  href={carCockpit}
                  width="1600"
                  height="900"
                  preserveAspectRatio="none"
                />
              </g>

              <circle
                cx="682"
                cy="655"
                r="175"
                fill="none"
                stroke="transparent"
                strokeWidth="52"
                onPointerDown={handleWheelPointerDown}
                onPointerMove={handleWheelPointerMove}
                onPointerUp={handleWheelPointerUp}
                onPointerCancel={handleWheelPointerUp}
                className="pointer-events-auto touch-none"
              />

              <foreignObject
                x="522"
                y="622"
                width="92"
                height="62"
                className="pointer-events-auto"
              >
                <div
                  xmlns="http://www.w3.org/1999/xhtml"
                  className="grid h-full w-full grid-cols-2 gap-1 rounded-lg border border-white/15 bg-black/80 p-1 backdrop-blur-sm"
                >
                  {LEFT_WHEEL_BUTTONS.map((btn) => (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => jumpToSection(btn.id)}
                      className="cursor-pointer truncate rounded border border-white/10 bg-white/[0.06] px-1 font-mono text-[8px] font-medium text-zinc-100 uppercase active:border-sky-400/70 active:bg-sky-500/25"
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </foreignObject>

              <foreignObject
                x="748"
                y="622"
                width="94"
                height="62"
                className="pointer-events-auto"
              >
                <div
                  xmlns="http://www.w3.org/1999/xhtml"
                  className="grid h-full w-full grid-cols-2 gap-1 rounded-lg border border-white/15 bg-black/80 p-1 backdrop-blur-sm"
                >
                  {RIGHT_WHEEL_BUTTONS.map((btn) => (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => jumpToSection(btn.id)}
                      className="cursor-pointer truncate rounded border border-white/10 bg-white/[0.06] px-1 font-mono text-[8px] font-medium text-zinc-100 uppercase active:border-violet-400/70 active:bg-violet-500/25"
                    >
                      {btn.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      ensureAudio();
                      if (audioEnabled && !audioUnlocked) return;
                      toggleAudio();
                    }}
                    className={`inline-flex cursor-pointer items-center justify-center gap-0.5 rounded border px-1 font-mono text-[7.5px] font-medium uppercase ${
                      audioEnabled
                        ? 'border-sky-400/60 bg-sky-500/25 text-sky-200'
                        : 'border-white/15 bg-white/5 text-zinc-400'
                    }`}
                  >
                    {audioEnabled ? (
                      <Volume2 className="h-2.5 w-2.5 shrink-0" />
                    ) : (
                      <VolumeX className="h-2.5 w-2.5 shrink-0" />
                    )}
                    <span>{audioEnabled ? (audioUnlocked ? 'Rev' : 'Tap') : 'Mute'}</span>
                  </button>
                </div>
              </foreignObject>

              {onReplayIntro && (
                <foreignObject
                  x="718"
                  y="698"
                  width="52"
                  height="38"
                  className="pointer-events-auto"
                >
                  <div
                    xmlns="http://www.w3.org/1999/xhtml"
                    className="flex h-full w-full items-center justify-center"
                  >
                    <button
                      type="button"
                      onClick={onReplayIntro}
                      className="inline-flex h-8 w-12 cursor-pointer flex-col items-center justify-center rounded-full border border-emerald-400/50 bg-black/85 font-mono text-[7px] text-emerald-300 uppercase"
                    >
                      <RotateCcw className="h-2.5 w-2.5" />
                      <span>Intro</span>
                    </button>
                  </div>
                </foreignObject>
              )}
            </g>

            {/* Infotainment Screen */}
            <foreignObject x="930" y="550" width="234" height="92">
              <div
                xmlns="http://www.w3.org/1999/xhtml"
                className="flex h-full w-full flex-col justify-between overflow-hidden rounded-lg border border-sky-400/30 bg-zinc-950/90 p-2.5 shadow-[inset_0_0_14px_rgba(56,189,248,0.18)]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[8px] tracking-widest text-sky-400 uppercase">
                    ROUTE {route.code}
                  </span>
                  <span className="font-mono text-[8px] text-emerald-400">
                    {liveSpeed} KM/H
                  </span>
                </div>
                <p className="truncate font-display text-xs font-semibold text-white">
                  {route.name}
                </p>
                <div>
                  <div className="mb-1 flex justify-between font-mono text-[7px] text-zinc-400 uppercase">
                    <span>Turn Wheel: L↓ / R↑</span>
                    <span>{liveRpm}k RPM</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      style={{ width: `${rpmPercent}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-sky-400 via-violet-500 to-rose-500 transition-[width] duration-75"
                    />
                  </div>
                </div>
              </div>
            </foreignObject>
          </svg>
        </div>
      </div>
    </div>
  );
}
